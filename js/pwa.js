/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
(()=>{
 if(!['https:','http:'].includes(location.protocol)||!window.isSecureContext||!('serviceWorker' in navigator))return;
 const panel=document.getElementById('pwaPanel'), install=document.getElementById('pwaInstall'), help=document.getElementById('pwaHelp'), status=document.getElementById('pwaStatus'), instructions=document.getElementById('pwaInstructions');
 const messages={
 ca:['Instal·la l’aplicació','Com instal·lar-la al mòbil','Preparant el mode offline…','Disponible sense connexió.','No s’ha pogut preparar el mode offline.','Android: obre el menú de Chrome i tria Instal·la l’aplicació o Afegeix a la pantalla d’inici. iPhone/iPad: a Safari, toca Comparteix i Afegeix a la pantalla d’inici. Les opcions depenen del navegador. Espera que el mode offline estigui disponible abans de desconnectar-te.','Hi ha una actualització. Tanca totes les finestres de l’aplicació i torna-la a obrir.'],
 es:['Instalar aplicación','Cómo instalarla en el móvil','Preparando el modo sin conexión…','Disponible sin conexión.','No se ha podido preparar el modo sin conexión.','Android: abre el menú de Chrome y selecciona Instalar aplicación o Añadir a pantalla de inicio. iPhone/iPad: en Safari, pulsa Compartir y Añadir a pantalla de inicio. Las opciones dependen del navegador. Espera a que el modo sin conexión esté disponible.','Hay una actualización. Cierra todas las ventanas de la aplicación y vuelve a abrirla.'],
 en:['Install app','How to install on mobile','Preparing offline access…','Available offline.','Offline preparation failed.','Android: open Chrome’s menu and choose Install app or Add to Home screen. iPhone/iPad: in Safari, tap Share and Add to Home Screen. Options depend on the browser. Wait until offline access is ready before disconnecting.','An update is available. Close all app windows and reopen the app.'],
 fr:['Installer l’application','Installation sur mobile','Préparation du mode hors connexion…','Disponible hors connexion.','Impossible de préparer le mode hors connexion.','Android : ouvrez le menu de Chrome et choisissez Installer l’application ou Ajouter à l’écran d’accueil. iPhone/iPad : dans Safari, touchez Partager puis Sur l’écran d’accueil. Les options dépendent du navigateur. Attendez que le mode hors connexion soit prêt.','Une mise à jour est disponible. Fermez toutes les fenêtres de l’application puis rouvrez-la.']};
 let deferred=null, phase=2, update=false;
 function paint(){const m=messages[lang]||messages.en;panel.hidden=module8!=='home';install.hidden=!deferred;install.textContent=m[0];help.textContent=m[1];status.textContent=m[phase]+(update?' '+m[6]:'');instructions.textContent=m[5];}
 const previous=renderModules;renderModules=function(){previous();paint()};
 help.onclick=()=>{instructions.hidden=!instructions.hidden;help.setAttribute('aria-expanded',String(!instructions.hidden))};
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;paint()});
 install.onclick=async()=>{if(!deferred)return;const prompt=deferred;deferred=null;paint();try{await prompt.prompt();await prompt.userChoice}catch(e){console.warn(e)}};
 window.addEventListener('appinstalled',()=>{deferred=null;paint()});
 paint();
 navigator.serviceWorker.register('./service-worker.js').then(reg=>{
  const inspect=()=>{update=!!reg.waiting&&!!navigator.serviceWorker.controller;paint()};
  inspect();reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{inspect();if(w.state==='redundant'&&!reg.active){phase=4;paint()}})});
  return navigator.serviceWorker.ready;
 }).then(()=>{phase=3;paint()}).catch(()=>{phase=4;paint()});
})();
