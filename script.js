// ============================================================
// ÍNDICE DO JAVASCRIPT
//  1 · Configuração ........ TEMA, link da NASC e números de WhatsApp (edite aqui)
//  2 · Tema de Natal ....... neve, emojis e contagem regressiva
//  3 · Crédito NASC ........ link do rodapé
//  4 · WhatsApp ............ ícone e botões que abrem o seletor de loja
//  5 · Menu e rodapé ....... menu do celular e ano do copyright
//  6 · Animação ao rolar ... efeito "reveal"
//  7 · Carrossel ........... vídeos do topo e fotos dos cards
//  8 · Bola de neve ........ segurar e soltar (só no Natal)
//  9 · Seletor de loja ..... janela "Com qual loja você quer falar?"
// 10 · Localização ......... abas das lojas e mapa
// ============================================================

// ============================================================
// 1 · CONFIGURAÇÃO (o que você mais vai editar)
// ============================================================
const THEME = "padrao"; // "auto" | "natal" | "padrao"
const NATAL_PERIODO = { inicio: "2026-10-01", fim: "2026-12-26" };
const NASC_URL = "https://instagram.com/nascfrontstudio";

const STORES = [
  {
    id: "centro",
    name: "Unidade Centro",
    addr: "Rua do Comércio, 416 – Centro",
    hours: "Seg a sex 8h às 18h · Sáb 8h às 14h",
    phone: "5582982036966",
    q: "Rua do Comércio, 416, Centro, Maceió - AL",
  },
  {
    id: "shopping",
    name: "Unidade Maceió Shopping",
    addr: "Maceió Shopping",
    hours: "Seg a sáb 10h às 22h · Dom 12h às 21h",
    phone: "5582982036966",
    q: "Maceió Shopping, Maceió - AL",
  },
];

function verificarNatalAtivo() {
  if (THEME === "natal") return true;
  if (THEME !== "auto") return false;

  const agora = new Date();
  const formatarDoisDigitos = (numero) => String(numero).padStart(2, "0");
  const dataHoje = `${agora.getFullYear()}-${formatarDoisDigitos(agora.getMonth() + 1)}-${formatarDoisDigitos(agora.getDate())}`;

  return dataHoje >= NATAL_PERIODO.inicio && dataHoje <= NATAL_PERIODO.fim;
}

const NATAL_ATIVO = verificarNatalAtivo();
const movimentoReduzido = () =>
  matchMedia("(prefers-reduced-motion:reduce)").matches;

// ============================================================
// 2 · TEMA DE NATAL
// ============================================================
function atualizarContagemNatal() {
  const elementoContagem = document.getElementById("count");
  if (!elementoContagem) return;

  const dataNatal = new Date(new Date().getFullYear(), 11, 25);
  const diasRestantes = Math.ceil((dataNatal - new Date()) / 864e5);

  if (diasRestantes > 0) {
    elementoContagem.textContent = `🎅 Faltam ${diasRestantes} dias para o Natal`;
    return;
  }

  elementoContagem.textContent =
    diasRestantes === 0 ? "🎄 Hoje é Natal!" : "🎄 Feliz Natal!";
}

function criarFlocosDeNeve(quantidade = 34) {
  if (movimentoReduzido()) return;

  for (let indice = 0; indice < quantidade; indice++) {
    const floco = document.createElement("span");
    floco.className = "snow";
    floco.textContent = "❄";
    floco.style.cssText = [
      `left:${Math.random() * 100}%`,
      `font-size:${10 + Math.random() * 14}px`,
      `animation-duration:${9 + Math.random() * 10}s`,
      `animation-delay:-${Math.random() * 14}s`,
      `--dx:${Math.random() * 80 - 40}px`,
      `opacity:${0.5 + Math.random() * 0.5}`,
    ].join(";");
    document.body.appendChild(floco);
  }
}

function inicializarTemaNatal() {
  if (!NATAL_ATIVO) return;

  const emojisNatal = ["🎄", "🎅", "🎁", "⭐"];
  document.documentElement.classList.add("natal");

  document.querySelectorAll(".hero-art .media").forEach((blocoMidia, indice) => {
    const elementoEmoji = blocoMidia.querySelector(".emo");
    if (elementoEmoji) elementoEmoji.textContent = emojisNatal[indice] || "🎄";
  });

  atualizarContagemNatal();
  criarFlocosDeNeve();
}

inicializarTemaNatal();

// ============================================================
// 3 · CRÉDITO NASC FRONT STUDIO (rodapé)
// ============================================================
function configurarLinkCredito() {
  const linkCredito = document.getElementById("nascLink");
  if (!linkCredito) return;

  const urlDestino = NASC_URL || linkCredito.getAttribute("href");
  if (!urlDestino || urlDestino === "#") {
    linkCredito.removeAttribute("href");
    linkCredito.style.cursor = "default";
    return;
  }

  linkCredito.href = urlDestino;
  linkCredito.target = "_blank";
  linkCredito.rel = "noopener";
}

configurarLinkCredito();

// ============================================================
// 4 · WHATSAPP: ícone e botões
// ============================================================
const WA_SVG =
  '<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

function montarUrlWhatsApp(telefone, mensagem) {
  return `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
}

function inicializarBotoesWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach((botao) => {
    const textoLimpo = botao.classList.contains("fab")
      ? ""
      : botao.innerHTML.replace("💬", "").trim();

    botao.innerHTML = WA_SVG + textoLimpo;
    botao.href = "#";
    botao.setAttribute("role", "button");
    botao.addEventListener("click", (evento) => {
      evento.preventDefault();
      abrirSeletorLoja(botao.dataset.wa);
    });
  });
}

inicializarBotoesWhatsApp();

// ============================================================
// 5 · MENU DO CELULAR E ANO DO RODAPÉ
// ============================================================
const menuNavegacao = document.getElementById("menu");
const botaoMenu = document.getElementById("burger");

if (menuNavegacao && botaoMenu) {
  botaoMenu.addEventListener("click", () =>
    menuNavegacao.classList.toggle("open"),
  );
  menuNavegacao
    .querySelectorAll("a")
    .forEach((link) =>
      link.addEventListener("click", () =>
        menuNavegacao.classList.remove("open"),
      ),
    );
}

const elementoAno = document.getElementById("y");
if (elementoAno) elementoAno.textContent = new Date().getFullYear();

// ============================================================
// 6 · ANIMAÇÃO AO ROLAR A PÁGINA (reveal)
// ============================================================
const observadorReveal = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("in");
      observadorReveal.unobserve(entrada.target);
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((elemento) => observadorReveal.observe(elemento));

// ============================================================
// 7 · CARROSSEIS (vídeos do topo e fotos dos cards de produtos)
// ============================================================
function aplicarEstadoMudo(video, estaMudo) {
  video.muted = estaMudo;
  video.defaultMuted = estaMudo;

  if (estaMudo) {
    video.setAttribute("muted", "");
    return;
  }

  video.removeAttribute("muted");
  video.volume = 1;
}

function atualizarBotaoMudo(botaoMudo, estaMudo) {
  botaoMudo.textContent = estaMudo ? "🔇" : "🔊";
  botaoMudo.setAttribute("aria-label", estaMudo ? "Ativar som" : "Desativar som");
  botaoMudo.setAttribute("aria-pressed", String(!estaMudo));
}

function configurarControlesToque(carrossel, aoNavegar) {
  let toqueInicialX = null;

  carrossel.addEventListener(
    "touchstart",
    (evento) => {
      toqueInicialX = evento.touches[0].clientX;
    },
    { passive: true },
  );

  carrossel.addEventListener("touchend", (evento) => {
    if (toqueInicialX === null) return;

    const deslocamentoX = evento.changedTouches[0].clientX - toqueInicialX;
    toqueInicialX = null;

    if (Math.abs(deslocamentoX) <= 40) return;
    aoNavegar(deslocamentoX < 0 ? 1 : -1);
  });
}

function atualizarVideosDoSlide(slides, indiceAtivo, estaMudo) {
  slides.forEach((slide, indice) => {
    const ativo = indice === indiceAtivo;
    slide.classList.toggle("on", ativo);

    const video = slide.querySelector("video");
    if (!video) return;

    aplicarEstadoMudo(video, estaMudo);

    if (!ativo) {
      video.pause();
      return;
    }

    video.currentTime = 0;
    video.play().catch(() => {});
  });
}

function iniciarCarrossel(carrossel, intervalo, atraso) {
  const slides = [...carrossel.querySelectorAll(".media")];
  const containerBolinhas = carrossel.querySelector(".car-dots");
  const temVideo = carrossel.querySelector("video") !== null;
  const botaoMudo = carrossel.querySelector(".car-mute");
  const legendaTopo =
    carrossel.id === "car" ? document.getElementById("heroCap") : null;

  let estaMudo = true;
  let indiceAtual = 0;
  let temporizador = null;

  if (temVideo && botaoMudo) {
    botaoMudo.addEventListener("click", (evento) => {
      evento.preventDefault();
      evento.stopPropagation();

      estaMudo = !estaMudo;
      carrossel
        .querySelectorAll("video")
        .forEach((video) => aplicarEstadoMudo(video, estaMudo));
      atualizarBotaoMudo(botaoMudo, estaMudo);

      const videoAtivo = slides[indiceAtual]?.querySelector("video");
      if (videoAtivo && !estaMudo) {
        videoAtivo.pause();
        videoAtivo.play().catch(() => {});
      }
    });
  }

  if (slides.length < 2) {
    carrossel.classList.add("single");
    if (legendaTopo && slides[0]) {
      legendaTopo.textContent = slides[0].dataset.cap || "";
    }
    return;
  }

  const irParaSlide = (novoIndice) => {
    indiceAtual = (novoIndice + slides.length) % slides.length;
    if (legendaTopo) {
      legendaTopo.textContent = slides[indiceAtual].dataset.cap || "";
    }

    atualizarVideosDoSlide(slides, indiceAtual, estaMudo);
    bolinhas.forEach((bolinha, indice) =>
      bolinha.classList.toggle("on", indice === indiceAtual),
    );
  };

  const iniciarAutoPlay = () => {
    clearInterval(temporizador);
    if (temVideo || movimentoReduzido()) return;
    temporizador = setInterval(() => irParaSlide(indiceAtual + 1), intervalo);
  };

  slides.forEach((slide, indice) => {
    const bolinha = document.createElement("button");
    bolinha.setAttribute(
      "aria-label",
      `${temVideo ? "Vídeo" : "Foto"} ${indice + 1}`,
    );
    bolinha.onclick = () => {
      irParaSlide(indice);
      iniciarAutoPlay();
    };
    containerBolinhas.appendChild(bolinha);

    const video = slide.querySelector("video");
    if (video) {
      video.addEventListener("ended", () => {
        if (indice === indiceAtual) irParaSlide(indiceAtual + 1);
      });
    }
  });

  const bolinhas = [...containerBolinhas.children];

  carrossel.querySelector(".prev").onclick = () => {
    irParaSlide(indiceAtual - 1);
    iniciarAutoPlay();
  };
  carrossel.querySelector(".next").onclick = () => {
    irParaSlide(indiceAtual + 1);
    iniciarAutoPlay();
  };

  if (!temVideo) {
    carrossel.addEventListener("mouseenter", () => clearInterval(temporizador));
    carrossel.addEventListener("mouseleave", iniciarAutoPlay);
  }

  configurarControlesToque(carrossel, (direcao) => {
    irParaSlide(indiceAtual + direcao);
    iniciarAutoPlay();
  });

  irParaSlide(0);
  setTimeout(iniciarAutoPlay, atraso);
}

document.querySelectorAll(".carousel").forEach((carrossel, indice) => {
  const ehCarrosselTopo = carrossel.id === "car";
  iniciarCarrossel(
    carrossel,
    ehCarrosselTopo ? 4500 : 5500,
    ehCarrosselTopo ? 0 : 700 * indice,
  );
});

document.querySelectorAll(".card .carousel .media").forEach((blocoMidia) => {
  const imagem = blocoMidia.querySelector(".photo");
  if (imagem) blocoMidia.style.setProperty("--bgimg", `url("${imagem.src}")`);
});

// ============================================================
// 8 · BOLA DE NEVE (só no Natal)
// ============================================================
function inicializarBolaDeNeve() {
  if (!NATAL_ATIVO) return;

  const TAMANHO_MAXIMO = 150;
  let bola = null;
  let animacaoId = null;
  let inicioTempo = 0;
  let posX = 0;
  let posY = 0;
  let inicioX = 0;
  let inicioY = 0;
  let timerSegurar = null;
  let ativo = false;

  const alvoInterativo = (evento) =>
    evento.target.closest("a,button,summary,input,textarea");

  const atualizarBola = (elemento, tamanho) => {
    elemento.dataset.s = tamanho;
    elemento.style.width = `${tamanho}px`;
    elemento.style.height = `${tamanho}px`;
    elemento.style.transform = `translate(${posX - tamanho / 2}px,${posY - tamanho / 2}px)`;
  };

  const crescerBola = (tempoAtual) => {
    if (!ativo) return;
    const novoTamanho = Math.min(
      TAMANHO_MAXIMO,
      12 + (tempoAtual - inicioTempo) / 18,
    );
    atualizarBola(bola, novoTamanho);
    animacaoId = requestAnimationFrame(crescerBola);
  };

  const removerDica = () => {
    document.querySelector(".snow-hint")?.remove();
  };

  const criarRespingo = (centroX, centroY, tamanho) => {
    const quantidade = Math.round(10 + tamanho / 5);
    for (let indice = 0; indice < quantidade; indice++) {
      const particula = document.createElement("div");
      const raio = 3 + Math.random() * (4 + tamanho / 25);
      const angulo = -Math.PI * Math.random();
      const velocidade = 40 + Math.random() * (60 + tamanho);

      particula.className = "snowdot";
      particula.style.cssText = `left:${centroX - raio / 2}px;top:${centroY - raio / 2}px;width:${raio}px;height:${raio}px`;
      document.body.appendChild(particula);

      particula.animate(
        [
          { transform: "translate(0,0)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angulo) * velocidade}px,${Math.sin(angulo) * velocidade * 0.8 + 30}px)`,
            opacity: 0,
          },
        ],
        { duration: 700, easing: "cubic-bezier(.2,.7,.3,1)" },
      ).onfinish = () => particula.remove();
    }
  };

  const arremessarBola = (elemento, tamanho) => {
    let x = posX;
    let y = posY;
    let velocidadeY = -3;
    let ultimoTempo = performance.now();

    const animarQueda = (tempoAtual) => {
      const fatorTempo = Math.min(32, tempoAtual - ultimoTempo) / 16;
      ultimoTempo = tempoAtual;
      velocidadeY += 0.8 * fatorTempo;
      y += velocidadeY * fatorTempo;
      elemento.style.transform = `translate(${x - tamanho / 2}px,${y - tamanho / 2}px)`;

      if (y + tamanho / 2 >= innerHeight - 6) {
        criarRespingo(x, innerHeight - 6, tamanho);
        elemento.remove();
        return;
      }

      requestAnimationFrame(animarQueda);
    };

    animarQueda(ultimoTempo);
  };

  const soltarBola = () => {
    clearTimeout(timerSegurar);
    timerSegurar = null;
    if (!ativo) return;

    ativo = false;
    document.body.style.userSelect = "";
    cancelAnimationFrame(animacaoId);
    arremessarBola(bola, parseFloat(bola.dataset.s));
    bola = null;
  };

  document.addEventListener("pointerdown", (evento) => {
    if (evento.button > 0 || alvoInterativo(evento)) return;

    inicioX = posX = evento.clientX;
    inicioY = posY = evento.clientY;
    timerSegurar = setTimeout(() => {
      removerDica();
      ativo = true;
      document.body.style.userSelect = "none";
      bola = document.createElement("div");
      bola.className = "snowball";
      document.body.appendChild(bola);
      inicioTempo = performance.now();
      atualizarBola(bola, 12);
      animacaoId = requestAnimationFrame(crescerBola);
      navigator.vibrate?.(10);
    }, 180);
  });

  document.addEventListener("pointermove", (evento) => {
    posX = evento.clientX;
    posY = evento.clientY;

    if (ativo) {
      atualizarBola(bola, parseFloat(bola.dataset.s));
      return;
    }

    if (timerSegurar && Math.hypot(posX - inicioX, posY - inicioY) > 12) {
      clearTimeout(timerSegurar);
      timerSegurar = null;
    }
  });

  document.addEventListener("pointerup", soltarBola);
  document.addEventListener("pointercancel", soltarBola);
  document.addEventListener("contextmenu", (evento) => {
    if (timerSegurar || ativo) evento.preventDefault();
  });

  setTimeout(() => {
    const dica = document.createElement("div");
    dica.className = "snow-hint";
    dica.textContent = "❄️ Segure em qualquer lugar para fazer uma bola de neve";
    document.body.appendChild(dica);
    setTimeout(() => dica.remove(), 7200);
  }, 2500);
}

inicializarBolaDeNeve();

// ============================================================
// 9 · SELETOR DE LOJA (janela "Com qual loja você quer falar?")
// ============================================================
function criarModalSeletorLoja() {
  const modal = document.createElement("div");
  modal.id = "waModal";
  modal.className = "wa-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "waTitle");

  const opcoesHtml = STORES.map(
    (loja) =>
      `<a class="wa-opt" data-store="${loja.id}" target="_blank" rel="noopener">${WA_SVG}<span><b>${loja.name}</b><small>${loja.addr} · ${loja.hours}</small></span></a>`,
  ).join("");

  modal.innerHTML = `<div class="wa-box"><button class="wa-close" aria-label="Fechar">×</button><h3 id="waTitle">Com qual loja você quer falar?</h3><p>Escolha a unidade mais perto de você.</p>${opcoesHtml}</div>`;
  document.body.appendChild(modal);

  modal.addEventListener("click", (evento) => {
    if (evento.target === modal || evento.target.closest(".wa-close")) {
      fecharSeletorLoja();
      return;
    }
    if (evento.target.closest(".wa-opt")) {
      setTimeout(fecharSeletorLoja, 200);
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharSeletorLoja();
  });

  return modal;
}

function abrirSeletorLoja(mensagem) {
  const modal = document.getElementById("waModal") || criarModalSeletorLoja();

  STORES.forEach((loja) => {
    modal.querySelector(`[data-store="${loja.id}"]`).href = montarUrlWhatsApp(
      loja.phone,
      mensagem,
    );
  });

  window._waLast = document.activeElement;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  modal.querySelector(".wa-opt").focus();
}

function fecharSeletorLoja() {
  const modal = document.getElementById("waModal");
  if (!modal?.classList.contains("open")) return;

  modal.classList.remove("open");
  document.body.style.overflow = "";
  window._waLast?.focus?.();
}

// ============================================================
// 10 · LOCALIZAÇÃO (abas das lojas + mapa do Google)
// ============================================================
function inicializarLocalizacao() {
  const secaoLocalizacao = document.getElementById("localizacao");
  if (!secaoLocalizacao) return;

  const obterPorId = (id) => document.getElementById(id);
  const abasLojas = [...secaoLocalizacao.querySelectorAll(".loc-tab")];

  obterPorId("locWa").innerHTML = WA_SVG + "Fale com nossa equipe";

  document.addEventListener("securitypolicyviolation", (evento) => {
    if (String(evento.blockedURI).includes("google.com")) {
      obterPorId("locMap").style.display = "none";
    }
  });

  const exibirLoja = (idLoja) => {
    const loja = STORES.find((item) => item.id === idLoja);
    if (!loja) return;

    const termoBusca = encodeURIComponent(loja.q);
    abasLojas.forEach((aba) => {
      const selecionada = aba.dataset.store === idLoja;
      aba.classList.toggle("on", selecionada);
      aba.setAttribute("aria-selected", selecionada);
    });

    obterPorId("locName").textContent = loja.name;
    obterPorId("locAddr").textContent = loja.addr;
    obterPorId("locHours").textContent = `🕗 ${loja.hours}`;
    obterPorId("locMap").src =
      `https://www.google.com/maps?q=${termoBusca}&output=embed`;
    obterPorId("locFbName").textContent = loja.name;
    obterPorId("locFbAddr").textContent = loja.addr;
    obterPorId("locOpen").href =
      `https://www.google.com/maps/search/?api=1&query=${termoBusca}`;
    obterPorId("locRoute").href =
      `https://www.google.com/maps/dir/?api=1&destination=${termoBusca}`;
    obterPorId("locWa").href = montarUrlWhatsApp(
      loja.phone,
      `Olá! Vi a ${loja.name} no site e quero falar com vocês.`,
    );
  };

  abasLojas.forEach((aba) =>
    aba.addEventListener("click", () => exibirLoja(aba.dataset.store)),
  );
  exibirLoja("centro");
}

inicializarLocalizacao();