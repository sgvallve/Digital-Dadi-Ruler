/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Static multilingual introduction; no network or persistent state.
const renderModules12=renderModules;
function syncHomeIntro12(){
 for(const id of ['homeIntro12','homeNotice12']) $(id).hidden=module8!=='home';
 document.querySelectorAll('[data-home-lang]').forEach(n=>n.hidden=n.dataset.homeLang!==lang);
}
renderModules=function(){renderModules12();syncHomeIntro12()};
syncHomeIntro12();
