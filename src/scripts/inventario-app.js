/** PoC Inventario — viewfinder + inferencia LAN */

const CLASS_LABELS = {
  soporte_tipo_a: 'Soporte A',
  tapon_b: 'Tapón B',
  tornilleria: 'Tornillería',
};

const BBOX_COLORS = {
  soporte_tipo_a: '#EF4444',
  tapon_b: '#2563EB',
  tornilleria: '#D97706',
};

const state = {
  apiBase: getApiBase(),
  online: false,
  stream: null,
  counts: {},
  sessionItems: [],
  loteId: `L-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(Math.floor(Math.random() * 900) + 100)}`,
  analyzing: false,
};

const els = {};

export function initInventarioApp() {
  els.statusBadge = document.getElementById('status-badge');
  els.statusLabel = document.getElementById('status-label');
  els.countBody = document.getElementById('count-body');
  els.video = document.getElementById('camera-video');
  els.canvas = document.getElementById('overlay-canvas');
  els.placeholder = document.getElementById('camera-placeholder');
  els.errorBanner = document.getElementById('error-banner');
  els.btnAnalyze = document.getElementById('btn-analyze');
  els.btnSync = document.getElementById('btn-sync');
  els.modal = document.getElementById('sync-modal');
  els.modalCode = document.getElementById('modal-json');
  els.btnCopy = document.getElementById('btn-copy');
  els.btnDownload = document.getElementById('btn-download');
  els.btnClose = document.getElementById('btn-close');
  els.toast = document.getElementById('toast');
  els.btnCamera = document.getElementById('btn-camera');
  els.cameraHint = document.getElementById('camera-hint');

  els.btnAnalyze?.addEventListener('click', onAnalyze);
  els.btnSync?.addEventListener('click', onSync);
  els.btnCopy?.addEventListener('click', onCopyJson);
  els.btnDownload?.addEventListener('click', onDownloadJson);
  els.btnClose?.addEventListener('click', closeModal);
  els.btnCamera?.addEventListener('click', () => startCamera());
  els.modal?.addEventListener('click', (e) => {
    if (e.target === els.modal) closeModal();
  });

  checkHealth();
  showCameraPrompt();
  setInterval(checkHealth, 15000);
}

function isSecureCameraContext() {
  if (window.isSecureContext) return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
}

function showCameraPrompt() {
  if (!els.placeholder || !els.cameraHint) return;

  if (!navigator.mediaDevices?.getUserMedia) {
    showError('Este navegador no soporta acceso a la cámara.');
    els.cameraHint.textContent = 'Navegador incompatible con getUserMedia.';
    if (els.btnCamera) els.btnCamera.hidden = true;
    return;
  }

  if (!isSecureCameraContext()) {
    els.placeholder.classList.add('viewfinder__placeholder--warn');
    els.cameraHint.textContent =
      'En móvil la cámara exige HTTPS. Usa https:// en esta misma IP (npm run dev:lan) o prueba en localhost en el PC.';
    showError('Conexión no segura (HTTP). La cámara no se abrirá en el móvil sin HTTPS.');
    return;
  }

  els.cameraHint.textContent = 'Pulsa «Activar cámara». El navegador pedirá permiso.';
}

function getApiBase() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('api');
  if (fromQuery) {
    const base = fromQuery.replace(/\/$/, '');
    localStorage.setItem('inventario_api', base);
    return base;
  }
  const stored = localStorage.getItem('inventario_api');
  if (stored) return stored.replace(/\/$/, '');
  return `http://${window.location.hostname}:8000`;
}

async function checkHealth() {
  try {
    const res = await fetch(`${state.apiBase}/`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error('health fail');
    const data = await res.json();
    state.online = data.status === 'ok';
    setOnline(state.online);
  } catch {
    state.online = false;
    setOnline(false);
  }
}

function setOnline(ok) {
  if (!els.statusBadge || !els.statusLabel) return;
  els.statusBadge.classList.toggle('badge--ok', ok);
  els.statusBadge.classList.toggle('badge--off', !ok);
  els.statusLabel.textContent = ok ? 'En línea' : 'Sin conexión';
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    showError('Este navegador no soporta acceso a la cámara.');
    return;
  }

  if (!isSecureCameraContext()) {
    showError('Necesitas HTTPS para la cámara en red local. Ejecuta: npm run dev:lan');
    return;
  }

  if (els.btnCamera) {
    els.btnCamera.disabled = true;
    els.btnCamera.textContent = 'Solicitando permiso…';
  }
  if (els.cameraHint) {
    els.cameraHint.textContent = 'Confirma el permiso en el diálogo del navegador.';
  }

  try {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
    }

    state.stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    els.video.srcObject = state.stream;
    els.video.playsInline = true;
    els.video.muted = true;
    await els.video.play();

    els.video.hidden = false;
    els.placeholder.hidden = true;
    hideError();
  } catch (err) {
    const name = err?.name || '';
    let msg = 'No se pudo abrir la cámara.';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      msg = 'Permiso denegado. En ajustes del navegador, permite la cámara para este sitio.';
    } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      msg = 'No se encontró ninguna cámara en el dispositivo.';
    } else if (name === 'NotReadableError') {
      msg = 'La cámara está en uso por otra aplicación.';
    } else if (name === 'SecurityError') {
      msg = 'Contexto no seguro. Usa HTTPS (npm run dev:lan) o localhost.';
    }

    showError(msg);
    if (els.cameraHint) els.cameraHint.textContent = msg;
    if (els.btnCamera) {
      els.btnCamera.disabled = false;
      els.btnCamera.textContent = 'Reintentar cámara';
    }
  }
}

function showError(msg) {
  if (els.errorBanner) {
    els.errorBanner.textContent = msg;
    els.errorBanner.hidden = false;
  }
}

function hideError() {
  if (els.errorBanner) els.errorBanner.hidden = true;
}

function showToast(msg) {
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.hidden = false;
  setTimeout(() => {
    els.toast.hidden = true;
  }, 2800);
}

async function onAnalyze() {
  if (state.analyzing || !state.stream) return;
  if (!state.online) {
    showToast('Sin conexión con la API de inferencia.');
    return;
  }

  state.analyzing = true;
  els.btnAnalyze.disabled = true;

  try {
    const blob = await captureFrame();
    const data = await predict(blob);
    if (data.status !== 'success') throw new Error(data.detail || 'Inferencia fallida');

    const changed = mergeSummary(data.summary || {});
    renderCounts(changed);
    drawDetections(data.detections || [], blob);
    appendSessionItems(data.detections || []);
    const total = Object.values(data.summary || {}).reduce((a, b) => a + Number(b), 0);
    showToast(total ? `+${total} pieza${total === 1 ? '' : 's'} detectada${total === 1 ? '' : 's'}` : 'Sin detecciones en esta foto.');
  } catch (err) {
    showToast(err.message || 'Error al analizar la foto.');
  } finally {
    state.analyzing = false;
    els.btnAnalyze.disabled = false;
  }
}

function captureFrame() {
  return new Promise((resolve, reject) => {
    const video = els.video;
    if (!video.videoWidth) {
      reject(new Error('Cámara no lista.'));
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('No se pudo capturar el frame.'));
    }, 'image/jpeg', 0.92);
  });
}

async function predict(blob) {
  const form = new FormData();
  form.append('file', blob, 'frame.jpg');
  const res = await fetch(`${state.apiBase}/predict`, {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(30000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || `API ${res.status}`);
  return data;
}

function mergeSummary(summary) {
  const changed = new Set();
  for (const [key, value] of Object.entries(summary)) {
    const label = CLASS_LABELS[key] || key;
    state.counts[label] = (state.counts[label] || 0) + Number(value);
    changed.add(label);
  }
  return changed;
}

function renderCounts(changed = new Set()) {
  if (!els.countBody) return;
  const entries = Object.entries(state.counts);
  if (!entries.length) {
    els.countBody.innerHTML =
      '<tr class="count-table__empty"><td colspan="2">Analiza una foto para ver el conteo</td></tr>';
    return;
  }
  els.countBody.innerHTML = entries
    .map(
      ([label, qty]) =>
        `<tr${changed.has(label) ? ' class="count-table__flash"' : ''}><td>${escapeHtml(label)}</td><td>${qty}</td></tr>`
    )
    .join('');
}

function drawDetections(detections, blob) {
  const video = els.video;
  const canvas = els.canvas;
  const ctx = canvas.getContext('2d');
  const rect = video.getBoundingClientRect();

  canvas.width = rect.width;
  canvas.height = rect.height;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scaleX = canvas.width / video.videoWidth;
  const scaleY = canvas.height / video.videoHeight;

  for (const det of detections) {
    const [x1, y1, x2, y2] = det.box;
    const color = BBOX_COLORS[det.class] || '#2563EB';
    const label = CLASS_LABELS[det.class] || det.class;
    const pct = Math.round((det.confidence || 0) * 100);

    const x = x1 * scaleX;
    const y = y1 * scaleY;
    const w = (x2 - x1) * scaleX;
    const h = (y2 - y1) * scaleY;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    const tag = `${label} ${pct}%`;
    ctx.font = '600 12px "DM Sans", sans-serif';
    const tw = ctx.measureText(tag).width + 8;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, Math.max(0, y - 22), tw, 20);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, Math.max(0, y - 22), tw, 20);
    ctx.fillStyle = '#1f2937';
    ctx.fillText(tag, x + 4, Math.max(14, y - 8));
  }

  void blob;
}

function appendSessionItems(detections) {
  for (const det of detections) {
    state.sessionItems.push({
      pieza: CLASS_LABELS[det.class] || det.class,
      cantidad: 1,
      confianza: Number((det.confidence || 0).toFixed(2)),
    });
  }
}

function buildExportJson() {
  const aggregated = {};
  for (const item of state.sessionItems) {
    aggregated[item.pieza] = aggregated[item.pieza] || { pieza: item.pieza, cantidad: 0, confianza: item.confianza };
    aggregated[item.pieza].cantidad += 1;
    aggregated[item.pieza].confianza = Math.max(aggregated[item.pieza].confianza, item.confianza);
  }

  const items = Object.values(aggregated).length
    ? Object.values(aggregated)
    : Object.entries(state.counts).map(([pieza, cantidad]) => ({
        pieza,
        cantidad,
        confianza: 0,
      }));

  return {
    lote_id: state.loteId,
    timestamp: new Date().toISOString(),
    items,
  };
}

function onSync() {
  const payload = buildExportJson();
  if (!payload.items.length) {
    showToast('No hay conteo para sincronizar. Analiza al menos una foto.');
    return;
  }
  els.modalCode.textContent = JSON.stringify(payload, null, 2);
  els.modal.hidden = false;
}

function closeModal() {
  if (els.modal) els.modal.hidden = true;
}

function onDownloadJson() {
  const text = els.modalCode?.textContent || '';
  if (!text) return;
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${state.loteId}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('JSON descargado.');
}

async function onCopyJson() {
  const text = els.modalCode?.textContent || '';
  try {
    await navigator.clipboard.writeText(text);
    showToast('JSON copiado al portapapeles.');
  } catch {
    showToast('No se pudo copiar. Selecciona el texto manualmente.');
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
