/* ==========================================================================
   MangueTech — conteúdo compartilhado do site
   --------------------------------------------------------------------------
   Identidade, contato e navegação. As páginas institucionais são estáticas;
   este arquivo só precisa ser alterado para mudar menu, rodapé ou assinatura.
   ========================================================================== */
window.MT = window.MT || {};

MT.site = {
  name: 'MangueTech',
  wordmark: 'MANGUE<span>TECH</span>',
  tagline: 'data driven & IA',
  city: 'Recife, Pernambuco • Brasil',
  website: 'www.manguetech.com.br',
  description:
    'Pesquisa aplicada que transforma as avaliações da educação básica em diagnóstico por habilidade, por turma e por estudante.',
  response: 'Respondemos em até 1 dia útil.'
};

/* Canais de contato do site.
   O formulário envia por e-mail através do FormSubmit (https://formsubmit.co),
   sem precisar de servidor. Na primeira mensagem, o FormSubmit manda um e-mail
   de ativação para o endereço abaixo: clique no link uma única vez.
   O WhatsApp abre uma conversa com a mensagem já preenchida.
   Para trocar os canais, altere apenas os valores deste objeto. */
MT.contact = {
  email: 'manguetechedu@gmail.com',
  whatsapp: '5581997399267',
  whatsappDisplay: '+55 (81) 99739-9267',
  formEndpoint: 'https://formsubmit.co/ajax/manguetechedu@gmail.com'
};

/* Os hrefs são relativos à raiz do site. O site.js prefixa o caminho
   correspondente à profundidade de cada página (data-root no <body>). */
MT.nav = [
  { id: 'home', label: 'Home', href: 'home/index.html' },
  { id: 'proposta', label: 'A proposta', href: 'proposta/index.html' },
  { id: 'prototipos', label: 'Protótipos', href: 'prototipos/index.html' },
  { id: 'sobre', label: 'Sobre', href: 'sobre/index.html' }
];
