/**
 * Busca os produtos e liga o catálogo (app.js).
 *
 * - No servidor da loja: GET api/catalogo/produtos, com os dados reais do PDV.
 * - Sem API (GitHub Pages responde 404): usa a cópia fixa em dados.js, como protótipo.
 * - API fora do ar: mostra o aviso e o WhatsApp da loja, em vez de preço ou estoque velhos.
 */
(function () {
    const conteudo = document.getElementById("conteudo");
    conteudo.innerHTML = '<p class="carregando" role="status">Carregando a coleção…</p>';

    function iniciar(aoVivo) {
        if (aoVivo) {
            document.documentElement.classList.add("ao-vivo");
            document.title = "Y&B Moda Kids · Catálogo";
        }
        window.iniciarCatalogo();
    }

    function usarCopia() {
        const s = document.createElement("script");
        s.src = "dados.js";
        s.onload = () => iniciar(false);
        s.onerror = foraDoAr;
        document.body.appendChild(s);
    }

    function foraDoAr() {
        conteudo.innerHTML = `
            <div class="vazio">
                <h2>Voltamos já</h2>
                <p>O catálogo está atualizando. Enquanto isso, fale com a loja pelo WhatsApp.</p>
                <a class="botao botao-whats" target="_blank" rel="noopener" href="https://wa.me/5511992087036">Falar com a loja</a>
            </div>`;
    }

    if (location.protocol === "file:") return usarCopia(); // aberto direto do disco

    fetch("api/catalogo/produtos", { headers: { accept: "application/json" }, cache: "no-cache" })
        .then((r) => {
            if (r.status === 404) return usarCopia();
            if (!r.ok || !/json/.test(r.headers.get("content-type") || "")) throw new Error(String(r.status));
            return r.json().then((d) => {
                if (!Array.isArray(d.produtos)) throw new Error("formato");
                window.PRODUTOS = d.produtos;
                iniciar(true);
            });
        })
        .catch(foraDoAr);
})();
