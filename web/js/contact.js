    // Lead Form Handling + localStorage backup
    const form = document.getElementById('lead-form');
    const feedback = document.getElementById('form-feedback');
    const feedbackMessage = document.getElementById('form-feedback-message');
    const fallbackContact = document.getElementById('form-fallback-contact');

    function showFormFeedback(key, background, color) {
      const dict = translations[document.documentElement.lang] || translations.es;
      feedback.style.display = 'block';
      feedback.style.background = background;
      feedback.style.color = color;
      feedbackMessage.setAttribute('data-i18n', key);
      feedbackMessage.textContent = dict[key];
      fallbackContact.hidden = key !== 'form_error';
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        showFormFeedback('form_sending', '#e2e8f0', '#334155');

        const formData = new FormData(form);
        const dataObj = Object.fromEntries(formData.entries());
        dataObj.timestamp = new Date().toISOString();

        // Save local backup in localStorage
        try {
          const leads = JSON.parse(localStorage.getItem('campo_colonia_leads') || '[]');
          leads.push(dataObj);
          localStorage.setItem('campo_colonia_leads', JSON.stringify(leads));
        } catch (err) {
          console.warn('LocalStorage error:', err);
        }

        try {
          const res = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
          });
          if (res.ok) {
            showFormFeedback('form_success', '#d1fae5', '#065f46');
            form.reset();
          } else {
            throw new Error('Error al enviar formulario');
          }
        } catch (err) {
          showFormFeedback('form_error', '#fee2e2', '#991b1b');
        }
      });
    }
