/* =========================================================
   Mascote interativo – Rei da Pizza
   Uso: <script src="mascote/mascote.js" defer></script>
   ========================================================= */
(function () {
  'use strict';

  // ---------- Configuração ----------
  var CONFIG = {
    pasta: 'mascote/',              // caminho dos arquivos de mídia
    velocidadeDesktop: 55,          // pixels por segundo
    velocidadeCelular: 35,
    duracaoPulo: 1500,              // ms
    margem: 8,                      // distância mínima das bordas (px)

    // Botões que fazem o mascote pular
    seletorBotoes: '.btn-pedido, .btn-whatsapp, .js-wa, .cta-order',

    // Links que esperam o pulo terminar antes de abrir
    seletorAtrasarLink: '.btn-pedido, .cta-order',
    atrasoLink: 1500                // ms (igual à duração do pulo)
  };

  // iPhone/iPad (qualquer navegador) e Safari no Mac não exibem
  // transparência em WebM: nesses casos usamos WebP animado.
  var ua = navigator.userAgent;
  var ehIOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var ehSafari = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(ua);
  var usarWebP = ehIOS || ehSafari;

  var reduzirMovimento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Montagem do elemento ----------
  function criarMidia(nome, classe, emLoop) {
    var el;
    if (usarWebP) {
      el = document.createElement('img');
      el.src = CONFIG.pasta + nome + '.webp';
      el.alt = '';
      el.decoding = 'async';
    } else {
      el = document.createElement('video');
      el.src = CONFIG.pasta + nome + '.webm';
      el.muted = true;
      el.defaultMuted = true;
      el.playsInline = true;
      el.loop = emLoop;
      el.preload = 'auto';          // só é criado depois que a página termina de carregar
      el.setAttribute('muted', '');
      el.setAttribute('playsinline', '');
      el.setAttribute('disablepictureinpicture', '');
    }
    el.className = 'mascote__midia ' + classe;
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  var raiz = document.createElement('div');
  raiz.className = 'mascote';
  raiz.setAttribute('aria-hidden', 'true');

  var flip = document.createElement('div');
  flip.className = 'mascote__flip';

  // Os vídeos só são criados em iniciar(), depois que a página carregou
  var andar = null;
  var pulo = null;
  var puloFalhou = false;
  raiz.appendChild(flip);

  // ---------- Estado ----------
  var x = CONFIG.margem;
  var direcao = 1;                  // 1 = direita, -1 = esquerda
  var pausado = false;
  var timerPulo = null;
  var ultimoTempo = null;

  function velocidade() {
    return window.innerWidth <= 768 ? CONFIG.velocidadeCelular : CONFIG.velocidadeDesktop;
  }

  // Não deixa o mascote entrar na área dos botões flutuantes do canto direito
  // (Pedir no WhatsApp e voltar ao topo) enquanto eles estiverem visíveis.
  var botoesFlutuantes = ['float', 'totop'];
  function limiteDireito() {
    var max = window.innerWidth - raiz.offsetWidth - CONFIG.margem;
    for (var i = 0; i < botoesFlutuantes.length; i++) {
      var b = document.getElementById(botoesFlutuantes[i]);
      if (b && b.classList.contains('show')) {
        max = Math.min(max, b.getBoundingClientRect().left - raiz.offsetWidth - CONFIG.margem);
      }
    }
    return Math.max(max, CONFIG.margem);
  }

  function tocar(el) {
    if (el.tagName === 'VIDEO') {
      var p = el.play();
      if (p && p.catch) p.catch(function () { /* autoplay bloqueado: ignora */ });
    }
  }

  // ---------- Caminhada (requestAnimationFrame) ----------
  function passo(agora) {
    if (ultimoTempo === null) ultimoTempo = agora;
    // limita o salto de tempo quando a aba volta do segundo plano
    var dt = Math.min((agora - ultimoTempo) / 1000, 0.1);
    ultimoTempo = agora;

    if (!pausado && !reduzirMovimento) {
      x += direcao * velocidade() * dt;
      var max = limiteDireito();

      if (x >= max) {
        // se os botões flutuantes apareceram com o mascote na frente, ele volta andando (sem pular de lugar)
        if (direcao === 1 && x - max < 2) x = max;
        direcao = -1;
        raiz.classList.add('mascote--esquerda');
      } else if (x <= CONFIG.margem) {
        x = CONFIG.margem;
        direcao = 1;
        raiz.classList.remove('mascote--esquerda');
      }
      raiz.style.transform = 'translate3d(' + x + 'px, 0, 0)';
    }
    requestAnimationFrame(passo);
  }

  // ---------- Pulo de alegria ----------
  function pular() {
    if (!pulo) return;              // mascote ainda não apareceu
    pausado = true;
    clearTimeout(timerPulo);

    if (puloFalhou) {
      // reserva: animação CSS por cima do vídeo de andar
      raiz.classList.remove('mascote--pulo-css');
      void raiz.offsetWidth;        // reinicia a animação se clicar de novo
      raiz.classList.add('mascote--pulo-css');
    } else {
      if (pulo.tagName === 'VIDEO') {
        pulo.currentTime = 0;
        tocar(pulo);
      }
      if (andar.tagName === 'VIDEO') andar.pause();
      raiz.classList.add('mascote--pulando');
    }

    timerPulo = setTimeout(voltarAAndar, CONFIG.duracaoPulo);
  }

  function voltarAAndar() {
    raiz.classList.remove('mascote--pulando', 'mascote--pulo-css');
    if (pulo.tagName === 'VIDEO') pulo.pause();
    tocar(andar);
    ultimoTempo = null;             // evita "teletransporte" após a pausa
    pausado = false;
  }

  // Abre o link depois do pulo. Se o navegador bloquear a nova aba,
  // abre na mesma aba para o cliente não ficar sem o pedido.
  function abrirLink(link) {
    var url = link.href;
    if (link.target === '_blank') {
      var aba = window.open(url, '_blank');
      if (aba) { try { aba.opener = null; } catch (err) {} return; }
    }
    window.location.href = url;
  }

  // Delegação: funciona também para botões criados depois do carregamento
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var botao = e.target.closest(CONFIG.seletorBotoes);
    if (!botao) return;

    var link = e.target.closest(CONFIG.seletorAtrasarLink);
    // Ctrl/Cmd/Shift + clique e botão do meio seguem o comportamento normal
    var cliqueComum = e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;

    // Links que abrem em nova aba seguem na hora (sem atraso): o navegador não bloqueia
    // e o cliente nunca sai do site. O mascote pula mesmo assim.
    if (link && link.target === '_blank') link = null;

    if (link && link.href && cliqueComum) {
      e.preventDefault();
      if (link.getAttribute('data-mascote-aguardando')) return; // evita clique duplo
      link.setAttribute('data-mascote-aguardando', '1');
      link.style.cursor = 'progress';
      pular();
      setTimeout(function () {
        link.removeAttribute('data-mascote-aguardando');
        link.style.cursor = '';
        abrirLink(link);
      }, CONFIG.atrasoLink);
      return;
    }

    pular();
  }, true);

  // Mantém o mascote dentro da tela ao girar o celular / redimensionar
  window.addEventListener('resize', function () {
    x = Math.min(Math.max(x, CONFIG.margem), Math.max(limiteDireito(), CONFIG.margem));
    raiz.style.transform = 'translate3d(' + x + 'px, 0, 0)';
  });

  // Economiza bateria: pausa o vídeo quando a aba fica oculta
  document.addEventListener('visibilitychange', function () {
    if (!andar || andar.tagName !== 'VIDEO') return;
    if (document.hidden) andar.pause();
    else if (!pausado) tocar(andar);
    ultimoTempo = null;
  });

  // ---------- Início ----------
  function iniciar() {
    andar = criarMidia('mascote-andando', 'mascote__andar', true);
    pulo = criarMidia('mascote-pulando', 'mascote__pulo', false);
    pulo.addEventListener('error', function () { puloFalhou = true; });
    flip.appendChild(andar);
    flip.appendChild(pulo);
    document.body.appendChild(raiz);
    raiz.style.transform = 'translate3d(' + x + 'px, 0, 0)';
    tocar(andar);
    requestAnimationFrame(passo);
  }

  // Só monta o mascote (e baixa os vídeos) depois que a página terminou de carregar,
  // para não disputar internet com a foto do topo e o conteúdo.
  // Só aparece no computador (tela acima de 768 px e mouse). No celular e no tablet
  // o mascote não é montado e os vídeos nem são baixados.
  var telaComputador = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)');
  var iniciado = false;
  function iniciarSeComputador() {
    if (iniciado || !telaComputador.matches) return;
    iniciado = true;
    iniciar();
  }
  // Se a janela do computador for aumentada depois, o mascote aparece
  if (telaComputador.addEventListener) telaComputador.addEventListener('change', iniciarSeComputador);
  else if (telaComputador.addListener) telaComputador.addListener(iniciarSeComputador);

  if (document.readyState === 'complete') {
    iniciarSeComputador();
  } else {
    window.addEventListener('load', iniciarSeComputador);
  }

  // Acesso manual, se quiser disparar o pulo por outro evento:
  // window.mascotePular();
  window.mascotePular = pular;
})();
