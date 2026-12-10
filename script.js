/* NexDev Software - interações: menu, ano, WhatsApp e demonstrações */

/* ============================================================
   CONFIGURAÇÃO: substitua pelo número real da NexDev.
   Formato: código do país + DDD + número, somente dígitos.
   Exemplo: 5511999999999
   ============================================================ */
const WHATSAPP_NUMBER = "5511955906678";

const WHATSAPP_GREETING = "Olá, NexDev! Quero conversar sobre um projeto.";

(function () {
  "use strict";

  const buildWhatsAppUrl = (text) =>
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

  // Ano do rodapé
  const year = document.getElementById("ano");
  if (year) year.textContent = new Date().getFullYear();

  // Links do WhatsApp: header, hero, CTA final e botão flutuante
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = buildWhatsAppUrl(link.dataset.whatsappMessage || WHATSAPP_GREETING);
  });

  // Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true")
    );
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 881px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  }

  // Abas de soluções: reduzem a rolagem e deixam o visitante escolher o caminho.
  const serviceTabs = document.querySelectorAll("[data-service-tab]");
  const servicePanels = document.querySelectorAll("[data-service-panel]");
  const setServiceTab = (name, shouldScroll = false) => {
    const selectedTab = document.querySelector(`[data-service-tab="${name}"]`);
    const selectedPanel = document.querySelector(`[data-service-panel="${name}"]`);
    if (!selectedTab || !selectedPanel) return;

    serviceTabs.forEach((tab) => {
      const active = tab === selectedTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    servicePanels.forEach((panel) => {
      const active = panel === selectedPanel;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    if (shouldScroll) {
      document.getElementById("solucoes")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  serviceTabs.forEach((tab) => tab.addEventListener("click", () => setServiceTab(tab.dataset.serviceTab)));
  document.querySelectorAll("[data-service-tab-target]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!serviceTabs.length) return;
      event.preventDefault();
      setServiceTab(link.dataset.serviceTabTarget, true);
    });
  });
  if (serviceTabs.length && window.location.hash === "#crescimento") setServiceTab("growth");

  // Montador de projeto: prepara uma conversa mais objetiva no WhatsApp.
  const builder = document.getElementById("project-builder-form");
  if (builder) {
    const options = [...builder.querySelectorAll('input[name="project"]')];
    const estimate = document.getElementById("project-estimate-value");
    const estimateNote = document.getElementById("project-estimate-note");
    const updateEstimate = () => {
      const selected = options.filter((option) => option.checked);
      if (!selected.length) {
        estimate.textContent = "A partir de uma conversa";
        estimateNote.textContent = "Selecione uma ou mais opções ao lado.";
        return;
      }

      const hasLongerProject = selected.some((option) => option.dataset.time === "2 a 4 semanas");
      const hasRepair = selected.some((option) => option.dataset.time === "A combinar");
      const time = hasRepair ? "A combinar após o diagnóstico" : hasLongerProject ? "De 2 a 4 semanas" : "De 1 a 2 semanas";
      estimate.textContent = time;
      estimateNote.textContent = `${selected.length} ${selected.length === 1 ? "necessidade selecionada" : "necessidades selecionadas"}.`;
    };
    options.forEach((option) => option.addEventListener("change", updateEstimate));
    builder.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = options.filter((option) => option.checked).map((option) => option.value);
      const message = selected.length
        ? `Olá, NexDev! Quero conversar sobre: ${selected.join(", ")}. Montei esse escopo inicial pelo site e gostaria de entender o próximo passo.`
        : "Olá, NexDev! Quero conversar sobre um projeto e entender o próximo passo.";
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  // Cards com demonstrações: clique no card ou use Enter/Espaço para abrir o exemplo.
  document.querySelectorAll("[data-demo-link]").forEach((card) => {
    const demoLink = card.dataset.demoLink;
    if (!demoLink) return;

    const openDemo = () => window.open(demoLink, "_blank", "noopener,noreferrer");
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      openDemo();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openDemo();
    });
  });

})();
