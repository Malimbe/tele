(function () {
  var $ = function (i) { return document.getElementById(i); }, corps = document.body;
  var RETOUR = 10009, OK = 13, G = 37, H = 38, D = 39, B = 40, JAUNE = 405, CH_PLUS = 427, CH_MOINS = 428, LECTURE = 10252;
  var web = !window.tizen; // page web : boutons a l'ecran, touche Retour du navigateur
  var PAS = 336, HAUTEUR = 288, VISIBLES = 5, YOUTUBE = '111299001912';
  var AIDE = 'OK : plein écran  •  Bouton jaune : favori';

  /* ---------- Lecteur : AVPlay sur la tele, <video> pour l'essai sur PC ---------- */
  var lecteur = (function () {
    var av = window.webapis && webapis.avplay ? webapis.avplay : null, video = $('video'), numero = 0, garde, api = { adresse: null, pret: false };
    if (av) document.documentElement.className = 'tele';
    function cadre() {
      if (!av) return;
      try { if (corps.classList.contains('plein')) av.setDisplayRect(0, 0, 1920, 1080); else av.setDisplayRect(800, 0, 1120, 630); } catch (e) {}
    }
    api.cadre = cadre;
    api.arreter = function () {
      numero++; clearTimeout(garde); api.adresse = null; api.pret = false; corps.classList.remove('lecture', 'charge');
      if (av) { try { av.stop(); } catch (e) {} try { av.close(); } catch (e) {} }
      else if (video.src) { video.pause(); video.removeAttribute('src'); video.load(); }
    };
    api.avancer = function (s) {
      if (!api.pret) return;
      if (av) { try { if (s > 0) av.jumpForward(s * 1000); else av.jumpBackward(-s * 1000); } catch (e) {} }
      else video.currentTime = Math.max(0, video.currentTime + s);
    };
    api.pause = function () { // renvoie vrai si la lecture est maintenant en pause
      if (!api.pret) return false;
      if (av) { try { if (av.getState() === 'PLAYING') { av.pause(); return true; } av.play(); } catch (e) {} return false; }
      if (!video.paused) { video.pause(); return true; } video.play(); return false;
    };
    api.ouvrir = function (adresse, surPret, surEchec, surFin) {
      api.arreter(); var moi = numero; api.adresse = adresse; corps.classList.add('charge');
      function siMoi(f) { return function () { if (moi === numero) f(); }; }
      var pret = siMoi(function () { clearTimeout(garde); if (api.pret) return; api.pret = true; corps.classList.remove('charge'); corps.classList.add('lecture'); surPret(); });
      var echec = siMoi(function () { api.arreter(); surEchec(); }), fin = siMoi(function () { api.arreter(); (surFin || surEchec)(); });
      garde = setTimeout(echec, 20000);
      if (av) {
        try {
          av.open(adresse); cadre();
          av.setListener({ onerror: echec, onstreamcompleted: fin });
          av.prepareAsync(siMoi(function () { cadre(); av.play(); pret(); }), echec);
        } catch (e) { setTimeout(echec, 0); }
      } else {
        video.onplaying = pret; video.onerror = echec; video.onended = fin; video.src = adresse;
        var p = video.play(); if (p && p.catch) p.catch(function () {});
      }
    };
    return api;
  })();

  /* ---------- Donnees et rangees ---------- */
  var favoris = []; try { favoris = JSON.parse(localStorage.getItem('favoris')) || []; } catch (e) {}
  var rangees = [], r = 0, colonnes = {}, plein = false, minuteurApercu, minuteurBandeau, enPanne = {};

  function image(el, c) { el.style.display = c.l ? '' : 'none'; if (c.l) el.src = c.l; }
  function construire() {
    var ordre = [], par = {}, fav = CHAINES.filter(function (c) { return favoris.indexOf(c.u) >= 0; });
    if (fav.length) { ordre.push('Favoris'); par.Favoris = fav; }
    CHAINES.forEach(function (c) { if (!par[c.g]) { par[c.g] = []; ordre.push(c.g); } par[c.g].push(c); });
    if (par.Films) par.Films = par.Films.concat({ n: 'YouTube', p: 'Films Nollywood gratuits', youtube: true });
    $('rangees').innerHTML = '';
    rangees = ordre.map(function (g, y) {
      var bloc = document.createElement('div'), titre = document.createElement('h2'), piste = document.createElement('div');
      bloc.className = 'rangee'; titre.textContent = g; piste.className = 'piste'; bloc.appendChild(titre); bloc.appendChild(piste);
      var cartes = par[g].map(function (c, x) {
        var e = document.createElement('div'), n;
        e.className = 'vignette' + (c.clair ? ' clair' : '') + (c.film ? ' film' : '') + (favoris.indexOf(c.u) >= 0 ? ' fav' : '');
        if (c.l) { n = document.createElement('img'); n.alt = c.n; n.src = c.l; } else { n = document.createElement('b'); n.textContent = c.n; }
        e.appendChild(n); if (c.film) { n = document.createElement('i'); n.textContent = c.n; e.appendChild(n); } piste.appendChild(e);
        e.onclick = function () { r = y; colonnes[g] = x; afficher(); valider(); };
        return e;
      });
      $('rangees').appendChild(bloc);
      return { g: g, chaines: par[g], cartes: cartes, piste: piste, bloc: bloc };
    });
    r = Math.min(r, rangees.length - 1);
  }
  function col() { var l = rangees[r]; return Math.min(colonnes[l.g] || 0, l.chaines.length - 1); }
  function choisie() { return rangees[r].chaines[col()]; }

  function afficher() {
    var vieux = document.querySelector('.choix'), l = rangees[r], x = col(), c = l.chaines[x];
    if (vieux) vieux.classList.remove('choix'); l.cartes[x].classList.add('choix');
    rangees.forEach(function (q, i) { q.bloc.className = 'rangee' + (i === r ? ' active' : i < r ? ' passee' : ''); });
    l.piste.style.transform = 'translateX(' + (-PAS * Math.max(0, Math.min(x, l.chaines.length - VISIBLES))) + 'px)';
    $('rangees').style.transform = 'translateY(' + (-HAUTEUR * r) + 'px)';
    $('titre').textContent = c.n; $('detail').textContent = c.p && c.p !== l.g ? c.p + '  •  ' + c.g_ : l.g;
    $('direct').className = c.youtube ? 'cache' : c.film ? 'film' : ''; $('direct').textContent = c.film ? 'FILM' : 'EN DIRECT';
    $('aide').textContent = c.youtube ? 'OK : ouvrir YouTube' : enPanne[c.u] ? 'Indisponible pour le moment' : AIDE;
    image($('affiche-logo'), c); $('affiche').className = c.film ? 'film' : ''; $('affiche').style.background = c.clair ? '#e9eaee' : '#15171d';
    if (plein || lecteur.adresse === c.u) return;
    // L'apercu ne part qu'apres une pause : la navigation reste fluide
    clearTimeout(minuteurApercu); if (lecteur.adresse) lecteur.arreter();
    if (!c.youtube) minuteurApercu = setTimeout(function () { lancer(c); }, 1000);
  }
  function lancer(c) {
    clearTimeout(minuteurApercu);
    lecteur.ouvrir(c.u, function () { delete enPanne[c.u]; if (plein) bandeau(''); }, function () {
      enPanne[c.u] = true;
      if (plein) bandeau('Indisponible pour le moment. Haut ou Bas pour changer de chaîne.', true);
      else if (choisie() === c) $('aide').textContent = 'Indisponible pour le moment';
    }, c.film ? function () { if (plein) touche({ keyCode: RETOUR, preventDefault: function () {} }); } : null);
  }

  /* ---------- Plein ecran ---------- */
  function bandeau(texte, fixe) {
    var c = choisie(); $('nom').textContent = c.n; $('etat').textContent = texte || (c.film ? 'OK : pause  •  Gauche / Droite : reculer, avancer  •  Retour : liste' : 'Haut / Bas : changer de chaîne  •  Retour : liste');
    image($('logo-plein'), c); $('bandeau-logo').className = c.film ? 'film' : c.clair ? 'clair' : '';
    $('bandeau').className = 'visible'; clearTimeout(minuteurBandeau);
    if (!fixe) minuteurBandeau = setTimeout(function () { $('bandeau').className = ''; }, 4500);
  }
  function valider() {
    var c = choisie();
    if (c.youtube) { clearTimeout(minuteurApercu); lecteur.arreter(); if (window.tizen) tizen.application.launch(YOUTUBE, function () {}, function () {}); else window.open('https://www.youtube.com/user/Nollywoodtvfr'); return; }
    if (web && !plein) history.pushState({ plein: 1 }, '');
    plein = true; corps.classList.add('plein');
    if (lecteur.adresse === c.u) { lecteur.cadre(); bandeau(lecteur.pret ? '' : 'Chargement...', !lecteur.pret); }
    else { bandeau('Chargement...', true); lancer(c); }
  }
  function zapper(sens) {
    var l = rangees[r], n = l.chaines.length, x = col();
    do { x = (x + sens + n) % n; } while (l.chaines[x].youtube);
    colonnes[l.g] = x; afficher(); bandeau('Chargement...', true); lancer(l.chaines[x]);
  }
  function reduire() { plein = false; corps.classList.remove('plein'); $('bandeau').className = ''; lecteur.cadre(); afficher(); }

  function favori() {
    var c = choisie(), g = rangees[r].g, i = favoris.indexOf(c.u); if (c.youtube) return;
    if (i >= 0) favoris.splice(i, 1); else favoris.push(c.u);
    try { localStorage.setItem('favoris', JSON.stringify(favoris)); } catch (e) {}
    construire(); rangees.forEach(function (q, k) { if (q.g === g) r = k; }); afficher();
  }

  /* ---------- Telecommande ---------- */
  function touche(e) {
    var k = e.keyCode === 27 ? RETOUR : e.keyCode === 70 ? JAUNE : e.keyCode, l = rangees[r], x = col(); // Echap et F : essai sur PC
    if (plein) {
      if (k === RETOUR) { if (web && history.state) history.back(); else reduire(); }
      else if (k === H || k === CH_PLUS) zapper(1);
      else if (k === B || k === CH_MOINS) zapper(-1);
      else if (l.chaines[x].film && (k === G || k === D)) { lecteur.avancer(k === D ? 30 : -30); bandeau(k === D ? 'Avance de 30 secondes' : 'Recul de 30 secondes'); }
      else if (l.chaines[x].film && (k === OK || k === LECTURE)) { if (lecteur.pause()) bandeau('En pause  •  OK : reprendre', true); else bandeau(''); }
      else if (k === OK || k === G || k === D || k === LECTURE) bandeau('');
      else return;
    } else if (k === OK) valider();
    else if (k === JAUNE) favori();
    else if (k === RETOUR) { if (r > 0 || x > 0) { r = 0; colonnes[rangees[0].g] = 0; afficher(); } else { lecteur.arreter(); if (window.tizen) tizen.application.getCurrentApplication().exit(); } }
    else if (k === G && x > 0) { colonnes[l.g] = x - 1; afficher(); }
    else if (k === D && x < l.chaines.length - 1) { colonnes[l.g] = x + 1; afficher(); }
    else if (k === H && r > 0) { r--; afficher(); }
    else if (k === B && r < rangees.length - 1) { r++; afficher(); }
    else if (k < G || k > B) return;
    e.preventDefault();
  }
  document.addEventListener('keydown', touche);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { clearTimeout(minuteurApercu); lecteur.arreter(); }
    else if (plein) { bandeau('Chargement...', true); lancer(choisie()); } else afficher();
  });
  if (window.tizen && tizen.tvinputdevice) ['ColorF2Yellow', 'ChannelUp', 'ChannelDown', 'MediaPlayPause'].forEach(function (t) { try { tizen.tvinputdevice.registerKey(t); } catch (e) {} });

  if (web) {
    var barre = document.createElement('div'); barre.id = 'boutons';
    [['\u25C0', G], ['\u25B6', D], ['\u25B2', H], ['\u25BC', B], ['Liste', RETOUR, 'liste']].forEach(function (b) {
      var x = document.createElement('div'); x.textContent = b[0]; x.className = b[2] || '';
      x.onclick = function (e) { e.stopPropagation(); touche({ keyCode: b[1], preventDefault: function () {} }); }; barre.appendChild(x);
    });
    corps.appendChild(barre); corps.classList.add('web');
    window.addEventListener('popstate', function () { if (plein) reduire(); });
    corps.addEventListener('mousemove', function () { if (plein && $('bandeau').className !== 'visible') bandeau(''); });
  }
  if (!window.tizen) { // Apercu sur PC : l'ecran de 1920 px est reduit a la largeur de la fenetre
    var ajuster = function () { document.documentElement.style.zoom = window.innerWidth / 1920; };
    window.addEventListener('resize', ajuster); ajuster();
  }
  CHAINES.forEach(function (c) { c.g_ = c.g; });
  construire(); afficher();
})();
