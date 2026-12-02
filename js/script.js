"use strict";
const WHATSAPP_NUMBER = "5531975114527";
const imageUrls = {
  car: "assets/images/carro.png",
  house: "assets/images/residencial.png",
  building: "assets/images/building.jpg",
  application: "assets/images/application.jpg",
  selo: "../assets/images/selo.png",
  img1: '../assets/images/img1.jpeg',
  img2: '../assets/images/img2.jpeg',
  img3: '../assets/images/img3.jpeg',
  img4: '../assets/images/img4.jpeg',
  img5: '../assets/images/img5.jpeg',
  img6: '../assets/images/img6.jpeg',
  img7: '../assets/images/img7.jpeg',
  img8: '../assets/images/img8.jpeg',
  img9: '../assets/images/im9.jpeg',
  img10: '../assets/images/img10.jpeg'
};

function generateWhatsAppMessage(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function initMobileMenu() {
  const button = document.querySelector("#menu-toggle"),
    nav = document.querySelector("#nav");
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.textContent = "☰";
    }),
  );
  window.addEventListener(
    "scroll",
    () =>
      document
        .querySelector("header")
        .classList.toggle("scrolled", scrollY > 20),
    { passive: true },
  );
}

document.querySelector("#benefits").innerHTML = [
  "☀️|Proteção UV",
  "🌡️|Conforto térmico",
  "🛡️|Mais privacidade",
  "🔒|Mais segurança",
  "🏠|Proteção do interior",
  "✨|Valorização estética",
]
  .map((s) => {
    const [icon, label] = s.split("|");
    return `
    
    <div class="benefit">
        <b aria-hidden="true">${icon}</b>${label}
    </div>`;
  })
  .join("");

const services = [
  [
    "Automotivo",
    "Proteção, conforto e estilo para o seu carro.",
    "car",
    "Automotivas",
  ],
  [
    "Residencial",
    "Mais conforto térmico, privacidade e proteção para sua casa.",
    "house",
    "Residenciais",
  ],
  [
    "Predial",
    "Tecnologia e eficiência para grandes superfícies envidraçadas.",
    "building",
    "Prediais",
  ],
  [
    "Películas de Segurança",
    "Uma camada adicional de proteção para seus vidros e seu patrimônio.",
    "application",
    "Segurança",
  ],
];

function renderServices() {
  document.querySelector("#services").innerHTML = services
    .map(
      ([name, desc, img, cat]) =>
        `<article class="service-card">
            <img src="${imageUrls[img]}" alt="${name} — imagem ilustrativa" loading="lazy">
        <div class="service-copy">
            <h3>${name}</h3>
            <p>${desc}</p>
            <a href="#peliculas" data-category="${cat}">CONHECER SOLUÇÕES ↗</a>
        </div>
    </article>`,
    )
    .join("");
  document.querySelector(".hero-image").style.backgroundImage =
    `url("${imageUrls.car}")`;
}

initMobileMenu();
renderServices();

const options = (values) => values.map((v) => `<option>${v}</option>`).join("");

const filterButtons = () =>
  `<div class="filters" aria-label="Filtrar categoria">${[
    "Todas",
    "Automotivas",
    "Residenciais",
    "Prediais",
    "Segurança",
  ]
    .map(
      (c, i) =>
        `<button type="button" class="${i === 0 ? "active" : ""}" aria-pressed="${i === 0}" data-filter="${c}">${c}</button>`,
    )
    .join("")}
        
    </div>`;

document.querySelector("#remaining").innerHTML = `

<section class="section" id="peliculas">
    <div class="wrap">
        <p class="eyebrow">
          A ESCOLHA COMEÇA AQUI
        </p>

        <h2>
          Uma película para cada necessidade.
        </h2>

        <p>
          Compare as aplicações. Nossa equipe ajuda você a definir o produto ideal.
        </p>
        
        ${filterButtons()}

      <div class="product-grid" id="products"></div>

      <p class="notice">
        Catálogo de soluções ilustrativo. Marca, disponibilidade, especificações e garantia serão confirmadas no orçamento.
      </p>
    </div>
</section>



${renderSimulatorSection()}



<section class="section">
  <div class="wrap guarantee">
  <div class="seal">
    <img src="${imageUrls.selo}" alt="Selo de garantia" style="width: 250px; height: 250px;"/>
  </div>
  <div>
    <p class="eyebrow">
      CONFIANÇA EM CADA APLICAÇÃO
    </p>
    <h2>
      Qualidade que acompanha você.
    </h2>
    <p>
      Qualidade e confiança em cada aplicação, com garantia para você aproveitar sua película com muito mais tranquilidade e segurança.</p>
      <p class="notice">
        Prazos, cobertura e condições da garantia: a confirmar conforme o produto escolhido. 
        Solicite os detalhes antes da contratação.
    </p>
  </div>
</div>

</section>

<section class="section muted" id="portfolio">
  <div class="wrap">
    <p class="eyebrow">PORTFÓLIO</p>
    <h2>Resultados que falam por nós.</h2>
    <p>Inspirações para o seu projeto. As fotos abaixo são ilustrativas; os trabalhos da Brasil Filmes serão adicionados em breve.</p>
    <div class="filters">
    
      ${["Todas", "Automotivas", "Residenciais", "Prediais"].map((c, i) => `<button data-gallery-filter="${c}" class="${i === 0 ? "active" : ""}" aria-pressed="${i === 0}">${c}</button>`).join("")}</div><div class="gallery" id="gallery">
    </div>
  </div>
</section>




<section class="section"><div class="wrap"><p class="eyebrow">SIMPLES DO COMEÇO AO FIM</p><h2>Da escolha à aplicação.</h2><div class="steps">${[
  ["Escolha sua solução", "Automotivo, residencial, predial ou segurança."],
  ["Encontre sua película", "Conheça e compare as opções disponíveis."],
  ["Solicite seu orçamento", "Entre em contato rapidamente pelo site."],
  [
    "Aplicação profissional",
    "Instalação realizada com cuidado e acabamento profissional.",
  ],
]
  .map(([t, d], i) => `<div><b>0${i + 1}</b><h3>${t}</h3><p>${d}</p></div>`)
  .join("")}</div></div></section>


<section class="section muted" id="sobre">
  <div class="wrap about">
  <div>
    <img src="${imageUrls.application}" loading="lazy" alt="Profissionais aplicando película em vidro — foto ilustrativa">
    <p class="notice"></p>
  </div>
  
  <div>
    <p class="eyebrow">
      CONHEÇA A BRASIL FILMES
    </p>

    <h2>
      Especialistas em proteção através do vidro.
    </h2>
    <p>
      Soluções automotivas e arquitetônicas para transformar sua relação com a luz, o calor e a privacidade.
    </p>
    <ul class="checklist">
      <li>Atendimento a domicílio</li>
      <li>Aplicação profissional</li>
      <li>Películas Premium</li>
      <li>Acabamento de qualidade</li>
      <li>Soluções para carros, casas e empresas</li>
    </ul>
    <a class="button quote-link" href="#orcamento">Converse com a nossa equipe ↗</a>
  </div>
</div>
</section>


<section class="section muted" id="faq">
  <div class="wrap faq-layout">
    <div>
      <p class="eyebrow">SUAS DÚVIDAS, RESPONDIDAS</p>
      <h2>Vamos deixar<br>tudo mais claro.</h2>
      <p>Precisa de uma orientação para seu projeto?</p>
      <a class="button quote-link" href="#orcamento">Fale com a Brasil Filmes ↗</a>
    </div>
    <div id="faq-items"></div>
  </div>
</section>


<section class="section dark" id="orcamento">
  <div class="wrap quote-layout">
    <div class="quote-info">
      <p class="eyebrow">
        SEU PRÓXIMO PASSO
      </p>
      <h2>
        Vamos encontrar<br>a proteção ideal<br>para você.
      </h2>
      <p>
        Conte o que você precisa. Ao continuar, seu pedido será preparado no WhatsApp para você revisar e enviar à nossa equipe.
      </p>
      <a href="tel:+5531975114527">(31) 97511-4527</a>
      <p class="notice">
        Orçamento personalizado, sem compromisso.<br>O preço será informado após a avaliação do serviço.
      </p>
    </div>
    
    <form class="quote-form" id="quote-form">
      <div class="form-row">
        <label>Nome *<input name="name" required autocomplete="name" maxlength="100"></label><label>Telefone / WhatsApp *<input name="phone" type="tel" required autocomplete="tel" placeholder="(31) 99999-9999" maxlength="20"></label></div><label>E-mail<input name="email" type="email" autocomplete="email" maxlength="150"></label><label>Tipo de serviço *<select name="service" id="quote-service">${options(["Automotivo", "Residencial", "Predial", "Segurança"])}</select></label><div id="automotive-fields"><div class="form-row"><label>Marca *<input name="brand" required maxlength="60"></label><label>Modelo *<input name="model" required maxlength="60"></label></div><div class="form-row"><label>Ano *<input name="year" required type="number" min="1950" max="2027"></label><label>Película desejada<select name="film">${options(["Quero orientação", "Controle solar", "Nanocerâmica", "Segurança", "G5", "G20", "G35",])}</select></label></div></div><div id="property-fields" hidden><div class="form-row"><label>Tipo de imóvel / aplicação *<input name="property" disabled maxlength="100" placeholder="Casa, loja, veículo..."></label><label>Quantidade de vidros<input name="glass" disabled type="number" min="1" max="10000"></label></div></div><label>Mensagem<textarea name="message" maxlength="2000" placeholder="Conte mais sobre o que você precisa."></textarea></label><p class="notice">Seus dados serão incluídos na mensagem do WhatsApp. Este formulário não armazena seu pedido.</p><button class="button" type="submit">Solicitar orçamento pelo WhatsApp ↗</button><p id="quote-status" role="status" class="notice"></p></form></div></section>


<section class="section final-cta"><div class="wrap"><p class="eyebrow">PROTEÇÃO PARA O QUE IMPORTA</p><h2>Seu carro. Sua casa. Seu patrimônio.<br>Mais protegidos.</h2><p>Encontre a solução ideal em películas e fale agora com a Brasil Filmes.</p><div class="actions"><a class="button quote-link" href="#orcamento">Falar no WhatsApp ↗</a><a class="button" href="#simulador">Simular película</a></div></div></section>
<section class="section muted" id="contato"><div class="wrap"><p class="eyebrow">ESTAMOS À SUA DISPOSIÇÃO</p><h2>Fale com a Brasil Filmes.</h2><div class="contact-grid"><div><h3>Telefone e WhatsApp</h3><a href="https://api.whatsapp.com/send/?phone=5531975114527&text=Ol%C3%A1%21+Vim+pelo+site+da+Brasil+Filmes.+Gostaria+de+solicitar+um+or%C3%A7amento+de+pel%C3%ADcula.&type=phone_number&app_absent=0">(31) 97511-4527</a><p><a class="quote-link" href="#orcamento">Iniciar uma conversa ↗</a></p></div><div><h3>Visite a Brasil Filmes</h3>
<p>Rua Jose de Vasconcelos Costa - Industrial, Contagem <br>MG, 32223-350.
</p></div><div><h3>Nossa Rede</h3><p>

<a href="https://www.instagram.com/brasilfilmesrodrigo" target="_blank">
  <img src="../assets/images/instagram.png" style="width: 24px; height: 24px; align-items:center; justify-content:center;" />
  <br>@brasilfilmesrodrigo
</a>
</p></div></div>

<div class="contact-map">
  <iframe 
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.979275918511!2d-44.037739224998596!3d-19.967373781429433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6be17216129f5%3A0x8c8277c899a26d9d!2sBrasil%20Filmes!5e0!3m2!1spt-BR!2sbr!4v1789232559793!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin">

    title = 'Mapa de localização da Brasil Filmes'
    width = '100%'
    height = "350"
    style = "border:0;"
    allowfullscreen
    loading = "lazy"
    referrerpolicy = "strict-origin-when-cross-origin"
  </iframe>
</div>

</div></section>`;



document.querySelector("#footer").innerHTML =
  `<div class="footer-grid"><div>
    <a href="#inicio" class="brand">
      <img src='../assets/images/logo.jpeg' alt="logo" class="brand-image" style="width: 150px; height: auto;" />
    </a><p>Insul-Filme Profissional</p><p class="notice">Proteção em cada detalhe.</p></div><div><h3>Explore</h3><a href="#sobre">Sobre nós</a><a href="#simulador">Simulador</a><a href="#portfolio">Portfólio</a></div><div><h3>Soluções</h3><a href="#servicos">Automotivo</a><a href="#servicos">Residencial e predial</a><a href="#peliculas">Segurança</a></div><div><h3>Contato</h3><a href="https://api.whatsapp.com/send/?phone=5531975114527&text=Ol%C3%A1%21+Vim+pelo+site+da+Brasil+Filmes.+Gostaria+de+solicitar+um+or%C3%A7amento+de+pel%C3%ADcula.&type=phone_number&app_absent=0" target="_blank">
  <img src="../assets/images/whatsapp.png" style="width: 24px; height: 24px; align-items:center; justify-content:center;" />
</a>
    <p class="notice">
      <a href="https://www.instagram.com/brasilfilmesrodrigo" target="_blank">
  <img src="../assets/images/instagram.png" style="width: 24px; height: 24px; align-items:center; justify-content:center;" />
</a>
    </p></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Brasil Filmes — Insul-Filme Profissional</span><span><button data-legal="privacy">Política de Privacidade</button> · <button data-legal="terms">Termos de Uso</button> · <button data-legal="credits">Imagens</button></span></div>`;



  
const productData = [
  ["Premium Automotivo", "Automotivas", "Carros", "100% UVA e UVB", "Até 99% de Retenção", "Verificar ficha técnica", "10 anos",],

  ["Automotivo Profissional", "Automotivas", "Carros","Média para Baixa Proteção", "Média para Baixa Proteção", "Verificar ficha técnica", "3 a 5 Anos",],

  ["Premium Residencial", "Residenciais", "Casas e apartamentos","99,9% UVA e UVB", "87% a 97% de Retenção", "Verificar ficha técnica", "6 a 10 Anos",],

  ["Residencial Profissional", "Residenciais", "Casas e apartamentos","Média para Alta Proteção", "Média para Alta Proteção", "Verificar ficha técnica", "3 a 5 Anos",],

  ["Premium Arquitetônico", "Prediais", "Edifícios e estabelecimentos","99,9% UVA e UVB", "87% a 97% de Retenção", "Verificar ficha técnica", "6 a 10 Anos",],

  ["Profissional Arquitetônico", "Prediais", "Edifícios e estabelecimentos","Média para Alta Proteção", "Média para Alta Proteção", "Verificar ficha técnica", "3 a 5 Anos",],

  ["Premium Segurança", "Segurança", "Aplicações sob avaliação","99,9% UVA e UVB", "94% de Retenção", "Verificar ficha técnica", "Vitalícia",],

  ["Carbôno", "Automotivas", "Carros", "Alta Proteção", "Média para Alta", "Verificar ficha técnica", "5 a 7 Anos",],
];
function filterProducts(category) {
  document.querySelector("#products").innerHTML = productData
    .filter((p) => category === "Todas" || p[1] === category)
    .map(
      ([n, c, a, protecao,conforto,ficha,garantia]) =>
        `<article class="product"><span class="product-tag">${c.toUpperCase()}</span><h3>${n}</h3><dl>${[
          ["Tonalidade", "A definir"],
          ["Proteção UV", protecao],
          ["Conforto térmico", conforto],
          ["Privacidade", ficha],
          ["Garantia", garantia],
          ["Aplicação", a],
        ]
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
          .join(
            "",
          )}</dl><a class="button" href="${generateWhatsAppMessage(`Olá! Vim pelo site da Brasil Filmes. Gostaria de um orçamento de ${n}, para aplicação em ${a}.`)}" target="_blank" rel="noopener">Solicitar orçamento ↗</a></article>`,
    )
    .join("");
  document.querySelectorAll("[data-filter]").forEach((b) => {
    b.classList.toggle("active", b.dataset.filter === category);
    b.setAttribute("aria-pressed", String(b.dataset.filter === category));
  });
}
document
  .querySelectorAll("[data-filter]")
  .forEach((b) =>
    b.addEventListener("click", () => filterProducts(b.dataset.filter)),
  );
document
  .querySelectorAll("[data-category]")
  .forEach((a) =>
    a.addEventListener("click", () => filterProducts(a.dataset.category)),
  );
filterProducts("Todas");
const faq = [
  [
    "Qual película é ideal para meu carro?",
    "A escolha depende do seu objetivo, dos vidros originais e das características do produto. Nossa equipe ajuda a comparar as opções no orçamento.",
  ],
  [
    "Qual a diferença entre G5, G20, G35?",
    "São referências de tonalidade. Os números menores representam uma aparência mais escura. Confirme a ficha técnica e a adequação da instalação com nossa equipe.",
  ],
  [
    "A película ajuda a reduzir o calor?",
    "O desempenho térmico varia por produto, podendo chegar até 100%. Solicite a ficha técnica da película escolhida para conhecer suas características.",
  ],
  [
    "A película oferece proteção UV?",
    "Sim, porém, a porcentagem de proteção varia por produto. Solicite a ficha técnica da película escolhida para conhecer suas características.",
  ],
  [
    "Existe garantia?",
    "As condições, cobertura e prazo serão informados conforme a película e o serviço contratados.",
  ],
  [
    "Quanto tempo demora a instalação?",
    "Depende da aplicação, da quantidade de vidros e da necessidade de remover películas anteriores. Consulte a previsão no orçamento.",
  ],
  [
    "Vocês trabalham com películas residenciais?",
    "Sim e também instalações a domicílio. Solicite uma avaliação para janelas, portas e outras superfícies de vidro da sua residência.",
  ],
  [
    "Vocês atendem prédios e empresas?",
    "Sim. Informe o tipo de imóvel, quantidade aproximada de vidros e objetivo do projeto para receber orientação.",
  ],
  [
    "O que é película antivandalismo?",
    "É uma categoria de película de segurança. Peça à equipe as características e limitações do produto; a aplicação não torna o vidro invulnerável.",
  ],
  [
    "Como solicitar orçamento?",
    "Preencha o formulário ou nos chame em nosso whatsapp. O site prepara uma mensagem no WhatsApp para você revisar e enviar.",
  ],
];
function initFAQ() {
  document.querySelector("#faq-items").innerHTML = faq
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join("");
}
const dialog = document.querySelector("#lightbox");
function openDialog(html) {
  document.querySelector("#dialog-content").innerHTML = html;
  dialog.showModal();
}
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
function initPortfolio() {
  const photos = [
    ["Automotivas", "car", "Automotivo"],
    ["Residenciais", "house", "Residencial"],
    ["Prediais", "building", "Predial"],
    ["Automotivas", "img1", "Automotivo"],
    ["Residenciais", "img2", "Residencial"],
    ["Automotivas", "img3", "Automotivo"],
    ["Automotivas", "img4", "Automotivo"],
    ["Automotivas", "img5", "Automotivo"],
    ["Prediais", "img6", "Predial"],
    ["Automotivas", "img7", "Automotivo"],
    ["Automotivas", "img8", "Automotivo"],
    ["Residenciais", "img9", "Residencial"],
    ["Residenciais", "img10", "Residencial"],
  ];
  function render(c) {
    document.querySelector("#gallery").innerHTML = photos
      .filter((p) => c === "Todas" || p[0] === c)
      .map(
        ([cat, img, title]) =>
          `<button data-photo="${img}" aria-label="Ampliar inspiração ${title}"><img loading="lazy" src="${imageUrls[img]}" alt="${title} — inspiração ilustrativa"><span>${title} <small>· Imagem ilustrativa</small> ↗</span></button>`,
      )
      .join("");
    document.querySelectorAll("[data-photo]").forEach((b) =>
      b.addEventListener("click", () => {
        openDialog(
          `<h3>Inspiração de aplicação</h3><div class="portfolio-compare"><img id="compare-photo" src="${imageUrls[b.dataset.photo]}" alt="Imagem ilustrativa ampliada"></div><label>Antes / Depois — efeito demonstrativo<input id="portfolio-range" type="range" min="0" max="60" value="0"></label><p class="notice">Comparação ilustrativa de luminosidade sobre a foto inteira. Não representa uma instalação real ou desempenho técnico.</p>`,
        );
        document
          .querySelector("#portfolio-range")
          .addEventListener(
            "input",
            (e) =>
              (document.querySelector("#compare-photo").style.filter =
                `brightness(${1 - Number(e.target.value) / 100})`),
          );
      }),
    );
  }
  document.querySelectorAll("[data-gallery-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      render(b.dataset.galleryFilter);
    }),
  );
  render("Todas");
}
function initTestimonials() {
  let index = 0;
  const reviews = [
    [
      "Cliente demonstrativo 01",
      "Automotivo",
      "“Espaço reservado para o relato de um cliente sobre a aplicação no veículo.”",
    ],
    [
      "Cliente demonstrativo 02",
      "Residencial",
      "“Espaço reservado para compartilhar uma experiência de aplicação residencial.”",
    ],
    [
      "Cliente demonstrativo 03",
      "Predial",
      "“Espaço reservado para a avaliação de um projeto comercial.”",
    ],
  ];
  function render() {
    const [name, service, quote] = reviews[index];
    document.querySelector("#testimonial").innerHTML =
      `<div class="stars" aria-label="Cinco estrelas de demonstração">★★★★★</div><blockquote>${quote}</blockquote><strong>${name}</strong><p class="notice">${service} · Demonstração ${index + 1} de 3</p>`;
  }
  document.querySelector("#review-prev").addEventListener("click", () => {
    index = (index + 2) % 3;
    render();
  });
  document.querySelector("#review-next").addEventListener("click", () => {
    index = (index + 1) % 3;
    render();
  });
  render();
}
function initQuoteForm() {
  const form = document.querySelector("#quote-form");
  function toggle() {
    const auto = form.elements.service.value === "Automotivo";
    document.querySelector("#automotive-fields").hidden = !auto;
    document.querySelector("#property-fields").hidden = auto;
    ["brand", "model", "year", "film"].forEach((n) => {
      form.elements[n].disabled = !auto;
      if (n !== "film") form.elements[n].required = auto;
    });
    ["property", "glass"].forEach((n) => (form.elements[n].disabled = auto));
    form.elements.property.required = !auto;
  }
  form.elements.service.addEventListener("change", toggle);
  toggle();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = form.elements.phone;
    phone.setCustomValidity("");
    const digits = phone.value.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      phone.setCustomValidity("Informe um telefone válido com DDD.");
      phone.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    const d = new FormData(form),
      auto = d.get("service") === "Automotivo";
    const message = `Olá! Vim pelo site da Brasil Filmes e gostaria de solicitar um orçamento.\nNome: ${d.get("name")}\nWhatsApp: ${d.get("phone")}${d.get("email") ? "\nE-mail: " + d.get("email") : ""}\nServiço: ${d.get("service")}\n${auto ? `Veículo: ${d.get("brand")} ${d.get("model")} ${d.get("year")}\nPelícula: ${d.get("film")}` : `Aplicação: ${d.get("property")}\nQuantidade de vidros: ${d.get("glass") || "A confirmar"}`}\nMensagem: ${d.get("message") || "Gostaria de orientação."}`;
    const url = generateWhatsAppMessage(message);
    window.open(url, "_blank", "noopener");
    const status = document.querySelector("#quote-status");
    status.textContent =
      "Pedido preparado. Revise e envie no WhatsApp. Se a janela não abriu, ";
    const a = document.createElement("a");
    a.textContent = "clique aqui para continuar";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.style.textDecoration = "underline";
    status.append(a);
  });
  form.elements.phone.addEventListener("input", () =>
    form.elements.phone.setCustomValidity(""),
  );
}
function initScrollAnimations() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.07 },
  );
  document
    .querySelectorAll(".section-heading,.steps>div,.about>div,.guarantee>div")
    .forEach((e) => {
      e.classList.add("reveal");
      observer.observe(e);
    });
}
document.querySelectorAll(".quote-link").forEach((a) => {
  a.href = generateWhatsAppMessage(
    "Olá! Vim pelo site da Brasil Filmes. Gostaria de solicitar um orçamento de película.",
  );
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll("[data-legal]").forEach((b) =>
  b.addEventListener("click", () => {
    const content = {
      privacy:
        "<h2>Política de Privacidade</h2><p>Os dados preenchidos no orçamento são usados para preparar uma mensagem no seu dispositivo. O site não mantém um banco de pedidos nem envia o formulário automaticamente. Ao abrir e enviar no WhatsApp, o conteúdo será compartilhado com a Brasil Filmes para atendimento.</p><p>Para questões sobre seus dados, entre em contato pelo (31) 9 7511-4527. Fontes externas e a hospedagem podem processar dados técnicos de acesso. O WhatsApp possui suas próprias condições de privacidade.</p>",
      terms:
        "<h2>Termos de Uso</h2><p>As informações e imagens deste site têm finalidade de apresentação. O simulador é ilustrativo. A disponibilidade, especificações, preço, adequação e garantia devem ser confirmados no orçamento. Uma solicitação não confirma contratação ou agendamento.</p>",
      credits:
        '<h2>Créditos das imagens</h2><p>Imagens ilustrativas; não representam trabalhos da Brasil Filmes.</p><p><a href="https://unsplash.com/s/photos/porsche-911" target="_blank" rel="noopener">Automóvel: Unsplash</a></p><p><a href="https://www.gh3.ca/project-index" target="_blank" rel="noopener">Residência: House 60, GH3</a></p><p><a href="https://unsplash.com/photos/modern-glass-building-reflecting-the-cloudy-sky-9dCMJL25DzI" target="_blank" rel="noopener">Edifício: Unsplash</a></p><p><a href="https://www.texastintmasters.com/pages/houston-commercial-window-film-at-patriot-industries" target="_blank" rel="noopener">Aplicação: Texas Tint Masters</a></p>',
    };
    openDialog(content[b.dataset.legal]);
  }),
);
initSimulator();
initFAQ();
initPortfolio();
initTestimonials();
initQuoteForm();
initScrollAnimations();
if (document.modelContext?.registerTool) {
  try {
    Promise.resolve(
      document.modelContext.registerTool({
        name: "configure_tint_preview",
        description:
          "Seleciona uma tonalidade na simulação visual, sem enviar orçamento.",
        inputSchema: {
          type: "object",
          properties: {
            tone: { type: "string", enum: ["G5", "G20", "G35", "G50", "G70"] },
          },
          required: ["tone"],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: false },
        execute(input) {
          if (
            !input ||
            !["G5", "G20", "G35", "G50", "G70"].includes(input.tone)
          )
            throw new Error("Tonalidade inválida");
          setTintTone(input.tone);
          updateVehiclePreview();
          return getSimulation();
        },
      }),
    ).catch(() => {});
  } catch {}
}
