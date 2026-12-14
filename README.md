<div align="center">

# 👑 Rei da Pizza

**Landing page de delivery da pizzaria Rei da Pizza, no João de Deus, São Luís - MA.**
Feita para transformar visita em pedido.

[![Site no ar](https://img.shields.io/badge/site-no%20ar-B3191C?style=for-the-badge)](https://oreidapizza-slz.netlify.app/)
[![Netlify](https://img.shields.io/badge/deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://oreidapizza-slz.netlify.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### [🍕 Ver o site → oreidapizza-slz.netlify.app](https://oreidapizza-slz.netlify.app/)

</div>

---

## O problema que este site resolve

Pizzaria de bairro costuma depender só do Instagram e do boca a boca. O cliente quer saber três coisas antes de pedir: **o que tem, quanto custa e se está aberto agora**. Este site responde as três em poucos segundos e leva direto ao pedido, pelo WhatsApp ou pelo cardápio online.

## Destaques

| | |
|---|---|
| 🟢 **Aberto agora?** | O selo no topo mostra em tempo real se a pizzaria está aberta, no horário de São Luís, e destaca o dia de hoje na tabela de horários. |
| 💬 **Pedido em 1 toque** | Todos os botões abrem o WhatsApp com a mensagem já escrita. O botão flutuante acompanha a rolagem. |
| 🛒 **Pedido pelo site** | Botões "Fazer pedido" levam ao cardápio online no Yooga. |
| 🧭 **Menu de navegação** | Leva direto a cada seção: diferenciais, sobre nós, cardápio, como funciona, avaliações e dúvidas. |
| 🕺 **Mascote animado** | Anda pela tela e pula quando o cliente clica num botão de pedido. Usa WebM com transparência e WebP no iPhone e no Safari. Fica parado para quem ativou "reduzir movimento" no aparelho. |
| 🔎 **Pronto para o Google** | Dados estruturados (`Restaurant`), descrição, Open Graph e geolocalização para aparecer melhor em buscas locais e ao compartilhar o link. |
| 📱 **Celular primeiro** | Layout pensado para o celular, onde está a maioria dos clientes de delivery. |
| ⚡ **Leve e sem dependências** | Um único HTML com CSS e JavaScript puros. Sem framework, sem build, sem banco de dados. |

## Estrutura da página

1. **Topo** com a proposta principal, prova social (nota no Google) e botão de pedido
2. **Faixa de oferta** (borda grátis e Pizza Trem)
3. **Por que pedir aqui**: os 4 diferenciais da casa
4. **Sobre nós**: a história da pizzaria
5. **Cardápio** com preços, bordas e adicionais
6. **Como funciona**: pedido em 3 passos
7. **Avaliações** reais do Google
8. **Dúvidas frequentes**
9. **Chamada final** com horários, endereço e mapa

## Arquivos

```
rei-da-pizza/
├── index.html          # página completa (HTML, CSS e JS)
├── img/
│   └── sobre-nos.jpg   # foto da seção Sobre nós
└── mascote/
    ├── mascote.css
    ├── mascote.js      # configuração do mascote no topo do arquivo
    ├── mascote-andando.webm / .webp
    └── mascote-pulando.webm / .webp
```

## Como rodar no computador

Não precisa instalar nada. Baixe o repositório e abra o `index.html` no navegador.

Para testar como no servidor (recomendado por causa do mascote e do mapa):

```bash
python -m http.server 8000
# depois acesse http://localhost:8000
```

## Como atualizar

| O que mudar | Onde |
|---|---|
| Preços e sabores | Seção `<!-- 5. CARDÁPIO -->` no `index.html` |
| Oferta da semana | Seção `<!-- 2. FAIXA DA OFERTA -->` |
| Horário de funcionamento | Tabela `#hours`, o script "Aberto agora?" no fim do arquivo e o bloco `openingHoursSpecification` no topo |
| Número do WhatsApp | Busque por `5598991325244` e troque em todos os lugares |
| Velocidade e comportamento do mascote | Objeto `CONFIG` no início de `mascote/mascote.js` |

## Publicação

O site é publicado pelo **Netlify**, ligado a este repositório. Cada envio para a branch principal atualiza o site automaticamente.

---

<div align="center">

**Rei da Pizza… sempre com você.**

📍 Av. Tales Neto, 36 · João de Deus · São Luís - MA
💬 WhatsApp [(98) 99132-5244](https://wa.me/5598991325244) · 📸 [@oreidapizza.slz](https://www.instagram.com/oreidapizza.slz/)

Desenvolvido por **[Clauber Rocha](https://github.com/ClauberRocha)**

<sub>Fotos ilustrativas de banco de imagens. Marca, nome e logotipo pertencem ao Rei da Pizza.</sub>

</div>
