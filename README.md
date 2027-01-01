# Comparador de Preços NX — site para a Vercel

Página única, leve e feita para celular, que mostra as ofertas vigentes dos
mercados de Nova Xavantina-MT, a comparação lado a lado e o ranking da edição.

## Arquivos

- `index.html` — a página (visual, busca, categorias, comparação). Não precisa
  mexer nele para atualizar preços.
- `logo.png` — a foto de perfil do grupo/Instagram, usada como logo redondo no
  cabeçalho do site (mesma identidade: azul-marinho `#071a2d`, amarelo
  `#ffb800`, título branco em caixa alta e NX amarelo).
- `dados.json` — **todos os dados**: mercados, ofertas, comparações e ranking.
  Atualizar preço = trocar só este arquivo.
- `README.md` — este guia.

A página carrega `dados.json` ao abrir. Se o arquivo não carregar (por
exemplo, abrindo o `index.html` direto no computador), ela usa uma cópia dos
dados embutida no próprio `index.html`, então nunca abre vazia.

Em "Ofertas de hoje", os mercados começam fechados (acordeão): tocar em
"Ver ofertas" expande só aquele mercado. Ao buscar um produto/marca ou tocar
numa categoria, os resultados de todos os mercados aparecem juntos, com o
mercado e a validade em cada oferta; "Limpar busca" volta aos mercados
fechados. Mercados com ofertas aparecem antes dos sem oferta vigente.

## Como subir na Vercel

### Opção 1 — pelo GitHub (recomendada, atualiza sozinha)

1. Crie um repositório no GitHub (ex.: `comparador-precos-nx`) e suba os
   arquivos desta pasta (`index.html`, `dados.json`, `README.md`).
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Não precisa configurar nada: sem framework, sem comando de build.
   Clique em **Deploy**.
4. A Vercel gera o link público (ex.: `comparador-precos-nx.vercel.app`).
   Esse é o link para a bio do Instagram e para o grupo do WhatsApp.
5. A cada atualização do `dados.json` no GitHub, a Vercel republica o site
   sozinha em segundos.

### Opção 2 — arrastar a pasta (rápido, atualização manual)

1. Na Vercel: **Add New → Project** e arraste a pasta `comparador-vercel`
   (ou o `.zip`) para a área de upload.
2. Clique em **Deploy**. O link público é gerado na hora.
3. Para atualizar preços depois, é preciso subir a pasta de novo — por isso a
   Opção 1 é melhor para a rotina de terça e sexta.

## Como atualizar os preços

1. Edite `dados.json` (ou substitua pelo arquivo novo da edição).
2. Suba a alteração no GitHub (commit). A Vercel republica sozinha.
3. Confira o link público no celular.

Nada publica sem revisão do Radames: a coleta prepara o `dados.json` novo,
ele aprova, e só então o arquivo sobe.

## Estrutura do dados.json

```json
{
  "atualizado_em": "31/12/2026",
  "cidade": "Nova Xavantina - MT",
  "grupo_whatsapp": "https://chat.whatsapp.com/...",
  "instagram": "@comparadorpreconx",
  "mercados": [
    {
      "id": "super-chaves",
      "nome": "Super Chaves",
      "validade": "Vale de 31/12/2026 a 01/01/2027, enquanto durar o estoque",
      "valido_ate": "2027-01-01",
      "fonte": "Encarte publicado pelo mercado",
      "fonte_url": "https://www.instagram.com/superchavesnx",
      "ofertas": [
        { "produto": "Repolho", "marca": "", "preco": 6.99, "unidade": "kg",
          "categoria": "Frutas e verduras" },
        { "produto": "Azeite Gallo", "marca": "Gallo", "preco": 21.99,
          "unidade": "un", "categoria": "Comida" }
      ]
    },
    {
      "id": "mix-araguaia",
      "nome": "Mix Araguaia",
      "validade": "", "valido_ate": null, "fonte": "", "ofertas": [],
      "aviso": "Este mercado não divulgou ofertas valendo hoje."
    }
  ],
  "comparacoes": [
    { "produto": "Repolho", "unidade": "kg",
      "precos": [
        { "mercado": "Super A Vistão", "preco": 3.90, "marca": "" },
        { "mercado": "Super Chaves", "preco": 6.99, "marca": "" }
      ] }
  ],
  "parecidos": [
    { "texto": "Produtos parecidos sem unidade equivalente, sem vencedor." }
  ],
  "ranking": {
    "titulo": "Mercado mais barato desta edição",
    "base": "10 produtos iguais, com a mesma unidade, nos encartes vigentes.",
    "resultado": [
      { "mercado": "Super A Vistão", "venceu": 5 },
      { "mercado": "Super Chaves", "venceu": 4 }
    ],
    "empates": 1
  }
}
```

Regras dos dados:

- `preco` é número com ponto decimal (`6.99`), sem `R$`.
- `unidade`: `kg`, `un`, `bandeja`, `peça` etc. Se o encarte não informa,
  deixe `""` e explique em `nota` (campo opcional da oferta).
- `categoria` vira o botão de filtro na página. Use nomes simples:
  `Comida`, `Carnes e frios`, `Frutas e verduras`, `Bebidas`, `Doces`,
  `Limpeza`, `Higiene`.
- `marca`: marca do produto **só quando o encarte especifica** (ex.: Gallo,
  Perdigão, Skol). Hortifruti/açougue a granel sem marca no encarte fica `""`
  — nunca inventar marca. A marca entra na busca e aparece no cartão
  **só quando o nome do produto ainda não a contém** (ex.: "Azeite" +
  selo "Marca: Gallo"; já "Azeite Gallo" não repete o selo, nem na
  mensagem de compartilhamento). Mantenha o campo preenchido mesmo assim:
  é ele que faz a busca por marca e o aviso de marcas diferentes.
- Comparação só entra em `comparacoes` quando é o mesmo produto, com a mesma
  unidade, em encartes valendo no mesmo dia. Preencha `marca` em cada preço
  quando o encarte especificar; se os dois lados tiverem marcas diferentes,
  a página sinaliza "Marcas diferentes — compare com ressalva" e o selo vira
  "Menor preço (marcas diferentes)". Parecido sem unidade equivalente
  vai para `parecidos`, sem declarar vencedor.
- Mercado sem encarte vigente fica com `ofertas: []` e o `aviso` honesto.
- `valido_ate`: **obrigatório em toda edição**, em todo mercado. Último dia
  de validade do encarte no formato `AAAA-MM-DD` (ex.: `"2027-01-01"`);
  mercado sem ofertas fica `null`. É a trava de validade do site: no dia
  seguinte ao `valido_ate`, as ofertas daquele mercado somem sozinhas da
  página (com aviso "venceram em DD/MM/AAAA — aguardando encarte novo") e
  comparações, parecidos e ranking que envolvam o mercado vencido também
  saem. Assim o site nunca mostra preço vencido como se valesse hoje, mesmo
  no fim de semana entre edições. Validade impressa confusa no encarte:
  usar a data final mais provável, manter a ressalva no texto `validade`
  e confirmar com o mercado.
- `fonte_url`: link para a fonte do encarte (Instagram/Facebook do mercado),
  exibido como "ver encarte ↗" discreto ao lado do nome do mercado.
  **Só preencher com URL verificada**; sem perfil confirmado, deixe `""`
  e nenhum link aparece — nunca inventar URL.

## Testar no computador

Na pasta do projeto:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Para ver como fica no celular,
aperte F12 e ative a visualização de aparelho móvel, ou abra o link da
Vercel direto no celular depois do deploy.

## Aplicativo no celular (PWA)

O site é instalável: botão "📱 Salvar no celular" no topo. No Android/Chrome ele abre o convite de instalação; no iPhone mostra o passo a passo (Compartilhar → Adicionar à Tela de Início). Arquivos: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — publicar todos junto com `index.html` e `dados.json`. O service worker usa network-first: com internet, página e preços vêm sempre frescos; o cache é só reserva offline.
