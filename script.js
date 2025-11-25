document.addEventListener('DOMContentLoaded',function(){
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if(navToggle && siteNav){
    navToggle.addEventListener('click',()=>{
      const opened = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', opened);
    });
  }

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const status = document.getElementById('form-status');
      if(!name || !email || !message){
        status.textContent = 'Please complete all fields.';
        return;
      }
      // Simulate success (in a real site you'd POST to a server)
      status.textContent = 'Thanks — your message was received (demo).';
      form.reset();
    });
  }

  // Flashcard toggles on problems page
  function initFlashcards(){
    const toggles = document.querySelectorAll('.flash-toggle');
    toggles.forEach(btn => {
      btn.addEventListener('click', (e)=>{
        const action = btn.getAttribute('data-action');
        const card = btn.closest('.flashcard');
        if(!card) return;
        const sol = card.querySelector('.flash-solution');
        const steps = card.querySelector('.flash-steps');

        if(action === 'toggle-solution'){
          const showing = sol.getAttribute('aria-hidden') === 'false';
          // toggle solution
          sol.setAttribute('aria-hidden', showing ? 'true' : 'false');
          btn.setAttribute('aria-expanded', !showing);
          // if showing solution, hide steps
          if(!showing && steps) steps.setAttribute('aria-hidden','true');
        }

        if(action === 'toggle-steps'){
          const showing = steps.getAttribute('aria-hidden') === 'false';
          steps.setAttribute('aria-hidden', showing ? 'true' : 'false');
          btn.setAttribute('aria-expanded', !showing);
          // when showing steps, hide solution
          if(!showing && sol) sol.setAttribute('aria-hidden','true');
        }
      });
    });
  }

  initFlashcards();
});
