/* Site configuration. Only add values you have verified. Never put private secrets here. */
window.SP = window.SP || {};
SP.config = {
  /* EmailJS (public values only). Create a service and a template with the variables
     from_name, reply_to and message, then paste the three IDs below. */
  emailjs: { publicKey: '', serviceId: '', templateId: '' },

  /* Live deployments. Leave empty to hide the "Live project" button.
     Intended for DermaAI, PulseTrack, Icelog and Jamb only. */
  liveUrls: { dermaai: '', pulsetrack: '', icelog: '', jamb: '' },

  /* GitHub repositories. Projects without a verified repo link to the profile. */
  profile: 'https://github.com/shameemxy',
  repos: {
    dermaai: 'https://github.com/shameemxy/DermaIQ',
    pulsetrack: 'https://github.com/shameemxy/PulseTrack-App',
    classtrack: '', icelog: '', civictrack: '', phishreflex: '', jamb: ''
  },

  email: 'shameem.ixe@gmail.com'
};

/* Shared helpers */
SP.reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
SP.desktop = window.matchMedia('(min-width: 761px)');
/* Position of a section in normal document flow, even while ScrollTrigger has it pinned. */
SP.flowTop = function (el) {
  var box = el.parentElement && el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
  return box.getBoundingClientRect().top + window.pageYOffset;
};
