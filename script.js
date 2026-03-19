// Toast
function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 2500);
}

// Step links - click to open step in popup modal
var stepModal = document.getElementById('step-modal');
var stepModalContent = stepModal && stepModal.querySelector('.step-modal-content');
var stepModalTitle = stepModal && stepModal.querySelector('.step-modal-title');
var stepModalClose = stepModal && stepModal.querySelector('.step-modal-close');
var stepModalBackdrop = stepModal && stepModal.querySelector('.step-modal-backdrop');

function openStepModal(stepNum) {
  if (!stepModal || !stepModalContent || !stepModalTitle) return;
  var section = document.getElementById('step-' + stepNum);
  if (!section) return;
  var heading = section.querySelector('.step-heading');
  var viewsRow = section.querySelector('.views-row');
  stepModalTitle.textContent = heading ? heading.textContent : 'Step ' + stepNum;
  stepModalContent.innerHTML = '';
  if (viewsRow) {
    var clone = viewsRow.cloneNode(true);
    stepModalContent.appendChild(clone);
  }
  stepModal.classList.add('open');
  stepModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeStepModal() {
  if (!stepModal) return;
  stepModal.classList.remove('open');
  stepModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.step-link').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var step = this.getAttribute('data-step');
    if (step) openStepModal(step);
  });
});

if (stepModalClose) stepModalClose.addEventListener('click', closeStepModal);
if (stepModalBackdrop) stepModalBackdrop.addEventListener('click', closeStepModal);
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  if (cardModal && cardModal.classList.contains('open')) {
    closeCardModal();
  } else if (stepModal && stepModal.classList.contains('open')) {
    closeStepModal();
  }
});

// Device click to focus / bring to front
document.querySelectorAll('.device-group .device-preview').forEach(function (preview) {
  preview.addEventListener('click', function (e) {
    if (e.target.closest('button, input, a, .email-link, .back-link, .forgot-link, .skip-link')) return;
    var group = this.closest('.device-group');
    if (!group) return;
    group.querySelectorAll('.device-preview').forEach(function (p) {
      p.classList.remove('focused');
    });
    this.classList.add('focused');
  });
});

// Click outside device to unfocus
document.addEventListener('click', function (e) {
  if (!e.target.closest('.device-preview')) {
    document.querySelectorAll('.device-preview.focused').forEach(function (p) {
      p.classList.remove('focused');
    });
  }
});

// Card close buttons (inside device previews)
document.addEventListener('click', function (e) {
  var closeBtn = e.target.closest('.card-close');
  if (!closeBtn) return;
  e.stopPropagation();
  if (closeBtn.closest('#card-modal')) {
    closeCardModal();
  } else {
    showToast('Close (Demo)');
  }
});

// Card expand - open modal with larger usable view
var cardModal = document.getElementById('card-modal');
var cardModalContent = cardModal && cardModal.querySelector('.card-modal-content');
var cardModalClose = cardModal && cardModal.querySelector('.card-modal-close');
var cardModalBackdrop = cardModal && cardModal.querySelector('.card-modal-backdrop');

function openCardModal(card) {
  if (!cardModal || !cardModalContent || !card) return;
  if (!card.classList.contains('card-block')) return;
  var clone = card.cloneNode(true);
  clone.classList.add('modal-card');
  cardModalContent.innerHTML = '';
  cardModalContent.appendChild(clone);
  cardModal.classList.add('open');
  cardModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCardModal() {
  if (!cardModal) return;
  cardModal.classList.remove('open');
  cardModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openCardModalFromClick(e) {
  var card = e.target.closest('.card-block');
  if (!card) return;
  if (e.target.closest('button, a, input, .email-link, .role-toggle, .email-form-wrap')) return;
  e.preventDefault();
  e.stopPropagation();
  openCardModal(card);
}
document.addEventListener('click', function (e) {
  var expandBtn = e.target.closest('.card-expand');
  if (expandBtn) {
    var card = expandBtn.closest('.card-block');
    if (card) {
      e.preventDefault();
      e.stopPropagation();
      openCardModal(card);
    }
    return;
  }
  openCardModalFromClick(e);
});

if (cardModalClose) cardModalClose.addEventListener('click', closeCardModal);
if (cardModalBackdrop) cardModalBackdrop.addEventListener('click', closeCardModal);

// Role toggle - switch content and sync across cards in same section
document.querySelectorAll('.role-toggle').forEach(function (toggle) {
  toggle.querySelectorAll('span[data-role]').forEach(function (span) {
    span.addEventListener('click', function (e) {
      e.stopPropagation();
      var role = this.getAttribute('data-role');
      if (!role) return;
      var card = toggle.closest('.initial-card');
      var section = card ? card.closest('.step-section') : null;
      // Update this card
      if (card) {
        card.setAttribute('data-role', role);
        card.querySelectorAll('.role-subtitle').forEach(function (el) {
          el.style.display = el.getAttribute('data-role') === role ? '' : 'none';
        });
        card.querySelectorAll('.role-panel').forEach(function (el) {
          el.style.display = el.getAttribute('data-role') === role ? '' : 'none';
        });
        var form = card.querySelector('.email-form');
        if (form) form.setAttribute('data-role', role);
      }
      // Sync to all initial-cards in same section
      if (section) {
        section.querySelectorAll('.initial-card').forEach(function (c) {
          if (c === card) return;
          c.setAttribute('data-role', role);
          c.querySelectorAll('.role-subtitle').forEach(function (el) {
            el.style.display = el.getAttribute('data-role') === role ? '' : 'none';
          });
          c.querySelectorAll('.role-panel').forEach(function (el) {
            el.style.display = el.getAttribute('data-role') === role ? '' : 'none';
          });
          var f = c.querySelector('.email-form');
          if (f) f.setAttribute('data-role', role);
        });
        section.querySelectorAll('.role-toggle').forEach(function (t) {
          t.querySelectorAll('span[data-role]').forEach(function (s) {
            s.classList.toggle('active', s.getAttribute('data-role') === role);
          });
        });
      }
      showToast('Switched to ' + role.charAt(0).toUpperCase() + role.slice(1));
    });
  });
});

// Ripple effect on buttons
document.querySelectorAll('.btn-primary, .social-btn').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    if (btn.closest('.email-form')) return;
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2;
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;
    var ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.cssText = 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:rgba(255,255,255,0.35);transform:scale(0);animation:ripple 0.6s ease-out forwards;pointer-events:none';
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(function () { ripple.remove(); }, 600);
  });
});

// Continue with email - navigate to new page
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.email-link');
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  var card = btn.closest('.initial-card');
  var role = card ? card.getAttribute('data-role') : 'user';
  window.location.href = 'email-login.html?role=' + encodeURIComponent(role);
});

// Back link - collapse form (inline cards in device previews)
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.back-link');
  if (!btn) return;
  e.stopPropagation();
  var card = btn.closest('.initial-card');
  if (!card) return;
  var role = card.getAttribute('data-role');
  var section = card.closest('.step-section');
  if (!section) return;
  section.querySelectorAll('.initial-card[data-role="' + role + '"]').forEach(function (c) {
    c.classList.remove('expanded');
  });
});

// Social buttons
document.querySelectorAll('.social-btn').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var role = this.closest('[data-role]').getAttribute('data-role');
    showToast('Social login (Demo) - ' + role);
  });
});

// Password toggle
document.querySelectorAll('.toggle-pw').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var input = this.closest('.input-wrap').querySelector('input');
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🙈';
      btn.setAttribute('aria-label', 'Hide password');
    } else {
      input.type = 'password';
      btn.textContent = '👁';
      btn.setAttribute('aria-label', 'Show password');
    }
  });
});

// Forgot password
document.querySelectorAll('.forgot-link').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    showToast('Reset link would be sent (Demo)');
  });
});

// Skip for now
document.querySelectorAll('.skip-link').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var section = this.closest('.step-section');
    var next = section.nextElementSibling;
    if (next) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast('Skipped. You can complete this later.');
  });
});

// Dashboard tabs - switch active tab
document.addEventListener('click', function (e) {
  var tab = e.target.closest('.dashboard-tab');
  if (!tab) return;
  e.preventDefault();
  e.stopPropagation();
  var tabs = tab.closest('.dashboard-tabs');
  if (!tabs) return;
  tabs.querySelectorAll('.dashboard-tab').forEach(function (t) { t.classList.remove('active'); });
  tab.classList.add('active');
  showToast(tab.textContent.trim() + ' (Demo)');
});

// Step card buttons (Send reset link, Update password, Continue, Save, etc.)
document.querySelectorAll('.step-card .btn-primary, .step-content .btn-primary, .dashboard-card .btn-primary').forEach(function (btn) {
  if (btn.closest('.email-form')) return;
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var label = btn.textContent.trim();
    showToast(label + ' (Demo)');
  });
});

// Upload and photo placeholders - clickable
document.querySelectorAll('.upload-placeholder, .photo-placeholder').forEach(function (el) {
  el.addEventListener('click', function (e) {
    e.stopPropagation();
    showToast(this.textContent.trim() + ' (Demo)');
  });
});

// Email validation
function isValidEmail(email) {
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Real-time validation and form submit
document.querySelectorAll('.email-form').forEach(function (form) {
  var emailInput = form.querySelector('input[type="email"]');
  var passwordInput = form.querySelector('input[type="password"]');
  var btn = form.querySelector('.btn-primary');

  function updateFormState() {
    var email = (emailInput && emailInput.value.trim()) || '';
    var password = (passwordInput && passwordInput.value) || '';
    var emailOk = email && isValidEmail(email);
    var pwdOk = password.length >= 6;
    form.classList.toggle('form-valid', emailOk && pwdOk);
    if (emailInput) {
      emailInput.classList.remove('input-valid', 'input-invalid');
      if (email) emailInput.classList.add(emailOk ? 'input-valid' : 'input-invalid');
    }
    if (passwordInput) {
      passwordInput.classList.remove('input-valid', 'input-invalid');
      if (password.length > 0) passwordInput.classList.add(pwdOk ? 'input-valid' : 'input-invalid');
    }
  }

  if (emailInput) emailInput.addEventListener('input', updateFormState);
  if (emailInput) emailInput.addEventListener('blur', updateFormState);
  if (passwordInput) passwordInput.addEventListener('input', updateFormState);
  if (passwordInput) passwordInput.addEventListener('blur', updateFormState);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var email = (emailInput && emailInput.value.trim()) || '';
    var password = (passwordInput && passwordInput.value) || '';
    var role = form.getAttribute('data-role');

    if (!email) {
      showToast('Please enter your email');
      if (emailInput) emailInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email');
      if (emailInput) emailInput.focus();
      return;
    }
    if (!password || password.length < 6) {
      showToast('Password must be at least 6 characters');
      if (passwordInput) passwordInput.focus();
      return;
    }

    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Signing in...';
      btn.classList.add('loading');
    }
    setTimeout(function () {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Sign In';
        btn.classList.remove('loading');
      }
      showToast('Signed in as ' + role + '!');
      if (form.closest('.email-login-page') || form.id === 'email-login-form') {
        setTimeout(function () { window.location.href = 'index.html'; }, 1200);
      }
    }, 800);
  });
});
