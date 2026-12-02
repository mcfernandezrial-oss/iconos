const clave='mis-finanzas.enlace-privado';
const formulario=document.getElementById('configuracion');
const direccion=document.getElementById('direccion');
const acciones=document.getElementById('acciones');
const abrir=document.getElementById('abrir');
const error=document.getElementById('error');
const instalar=document.getElementById('instalar');

function enlaceValido(texto) {
  try {
    const url=new URL(texto);
    if(url.origin==='https://script.google.com' && !url.username && !url.password &&
      /^\/macros\/s\/[a-zA-Z0-9_-]+\/exec\/?$/.test(url.pathname)) {
      return url.origin+url.pathname;
    }
  } catch {
    return '';
  }
  return '';
}

function mostrarEnlace(url) {
  direccion.value=url;
  acciones.hidden=!url;
  formulario.hidden=Boolean(url);
  if(url) abrir.href=url;
}

try {
  mostrarEnlace(enlaceValido(localStorage.getItem(clave)||''));
} catch {
  mostrarEnlace('');
}

formulario.addEventListener('submit',evento=>{
  evento.preventDefault();
  const url=enlaceValido(direccion.value.trim());
  if(!url) {
    error.textContent='Ingresá el enlace de Google Apps Script que termina en /exec.';
    return;
  }
  error.textContent='';
  try {
    localStorage.setItem(clave,url);
  } catch {
    error.textContent='Este navegador no pudo guardar el enlace para la próxima vez.';
  }
  mostrarEnlace(url);
});

document.getElementById('editar').addEventListener('click',()=>{
  formulario.hidden=false;
  direccion.focus();
});

let invitacion;
window.addEventListener('beforeinstallprompt',evento=>{
  evento.preventDefault();
  invitacion=evento;
  instalar.hidden=false;
});

instalar.addEventListener('click',async ()=>{
  if(!invitacion) return;
  instalar.hidden=true;
  try {
    await invitacion.prompt();
  } catch {
    error.textContent='Usá el menú de Chrome para instalar la app.';
  } finally {
    invitacion=undefined;
  }
});

window.addEventListener('appinstalled',()=>{instalar.hidden=true;});
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
