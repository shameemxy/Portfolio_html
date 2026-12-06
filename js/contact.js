/* Contact form: custom validation states, EmailJS delivery, honest feedback. */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var send = document.getElementById('form-send');
  var cfg = SP.config.emailjs;
  var configured = !!(cfg.publicKey && cfg.serviceId && cfg.templateId);
  if (configured && window.emailjs) { try { emailjs.init({ publicKey: cfg.publicKey }); } catch (e) { configured = false; } }

  var rules = {
    from_name: function (v) { return v.trim().length >= 2 ? '' : 'Please tell me your name.'; },
    reply_to: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address I can reply to.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'A few more words, please (at least 10 characters).'; }
  };

  function check(input, showValid) {
    var field = input.closest('[data-field]'), msg = field.querySelector('.field__msg');
    var err = rules[input.name](input.value);
    field.classList.toggle('is-invalid', !!err);
    field.classList.toggle('is-valid', !err && showValid && input.value.length > 0);
    input.setAttribute('aria-invalid', err ? 'true' : 'false');
    msg.textContent = err;
    return !err;
  }

  var inputs = Array.prototype.slice.call(form.querySelectorAll('input[name], textarea[name]')).filter(function (i) { return rules[i.name]; });
  inputs.forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value || i.closest('[data-field]').classList.contains('is-invalid')) check(i, true); });
    i.addEventListener('input', function () { if (i.closest('[data-field]').classList.contains('is-invalid')) check(i, true); });
  });

  function say(html) { status.innerHTML = html; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.company && form.elements.company.value) { say('Thanks.'); return; } /* honeypot */
    var bad = inputs.filter(function (i) { return !check(i, true); });
    if (bad.length) {
      bad[0].focus();
      say(bad.length === 1 ? 'One field needs another look.' : bad.length + ' fields need another look.');
      return;
    }
    var data = { from_name: form.elements.from_name.value.trim(), reply_to: form.elements.reply_to.value.trim(), message: form.elements.message.value.trim() };

    if (!configured || !window.emailjs) {
      var href = 'mailto:' + SP.config.email + '?subject=' + encodeURIComponent('Hello from ' + data.from_name) + '&body=' + encodeURIComponent(data.message + '\n\n' + data.from_name + ' (' + data.reply_to + ')');
      say('Direct sending is not switched on for this site yet. <a href="' + esc(href) + '">Open this message in your email app</a> instead.');
      return;
    }

    send.disabled = true; send.textContent = 'Sending…'; say('');
    emailjs.send(cfg.serviceId, cfg.templateId, data).then(function () {
      form.classList.add('is-sent'); send.textContent = 'Sent';
      say('Thank you, ' + esc(data.from_name.split(' ')[0]) + '. Your message is on its way.');
    }, function () {
      send.disabled = false; send.textContent = 'Send message';
      say('That did not go through. Please try again, or write to <a href="mailto:' + esc(SP.config.email) + '">' + esc(SP.config.email) + '</a>.');
    });
  });
})();
