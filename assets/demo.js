/* Formulário "Agendar demonstração".
   Não envia nada para servidor nenhum e não guarda nada: só monta a mensagem
   com os campos preenchidos e abre o WhatsApp ou o e-mail de quem preencheu. */
(function () {
  var WHATS = '5531998190810';
  var EMAIL = 'contato@impactosolucoes.com';

  document.querySelectorAll('form.demo-form').forEach(function (form) {
    var erro = form.querySelector('.err');

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var canal = (ev.submitter && ev.submitter.value) || 'whats';
      var d = new FormData(form);
      var nome = (d.get('nome') || '').trim();
      var empresa = (d.get('empresa') || '').trim();
      if (!nome || !empresa) {
        if (erro) erro.textContent = 'Preencha o seu nome e o nome da empresa.';
        (nome ? form.empresa : form.nome).focus();
        return;
      }
      if (erro) erro.textContent = '';

      var linhas = [
        'Olá! Quero agendar uma demonstração do Impacto HUB.',
        '',
        'Nome: ' + nome,
        'Empresa: ' + empresa,
        'Usa Sankhya: ' + (d.get('sankhya') || 'não informado'),
        'Segmento: ' + ((d.get('segmento') || '').trim() || 'não informado'),
        'Vende em marketplace: ' + (d.get('marketplace') || 'não informado')
      ];
      var obs = (d.get('obs') || '').trim();
      if (obs) linhas.push('', 'O que quero ver: ' + obs);
      var texto = linhas.join('\n');

      if (canal === 'email') {
        window.location.href = 'mailto:' + EMAIL +
          '?subject=' + encodeURIComponent('Demonstração do Impacto HUB — ' + empresa) +
          '&body=' + encodeURIComponent(texto);
      } else {
        window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
      }
    });
  });
})();
