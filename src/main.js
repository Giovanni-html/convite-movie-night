import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const btnNo = document.getElementById('btn-no');
  const btnYes = document.getElementById('btn-yes');
  
  // Logic for the "Não" button moving (Mobile focused)
  const moveBtnNo = (e) => {
    if (e) e.preventDefault();
    
    const card = document.getElementById('invite-card');
    const cardRect = card.getBoundingClientRect();
    
    // Size of the button
    const btnWidth = btnNo.offsetWidth || 128;
    const btnHeight = btnNo.offsetHeight || 50;
    
    // Padding inside the card so it doesn't touch the borders
    const padding = 16;
    const maxX = cardRect.width - btnWidth - padding;
    const maxY = cardRect.height - btnHeight - padding;
    
    const newX = Math.max(padding, Math.floor(Math.random() * maxX));
    const newY = Math.max(padding, Math.floor(Math.random() * maxY));
    
    // Move relatively to the card
    btnNo.style.position = 'absolute';
    btnNo.style.left = `${newX}px`;
    btnNo.style.top = `${newY}px`;
  };

  // Only run on click/touch, no hover
  btnNo.addEventListener('click', moveBtnNo);
  btnNo.addEventListener('touchstart', moveBtnNo, { passive: false });

  // Flow State
  const state = {
    filme1: null,
    filme2: null,
    salgado: null,
    doce: null,
    img1: null,
    img2: null,
    img3: null,
    img4: null,
  };

  // Logic for "Sim" button
  btnYes.addEventListener('click', () => {
    goToSection(2);
  });

  // Logic for option selection
  const options = document.querySelectorAll('.option-card');
  options.forEach(option => {
    option.addEventListener('click', function() {
      const step = parseInt(this.getAttribute('data-step'));
      const value = this.getAttribute('data-value');

      // Remove selected class from siblings
      const siblings = document.querySelectorAll(`.option-card[data-step="${step}"]`);
      siblings.forEach(sib => sib.classList.remove('selected'));
      
      // Add selected class to this
      this.classList.add('selected');

      // Update state
      const imgSrc = this.querySelector('img').src;
      if (step === 1) { state.filme1 = value; state.img1 = imgSrc; }
      if (step === 2) { state.filme2 = value; state.img2 = imgSrc; }
      if (step === 3) { state.salgado = value; state.img3 = imgSrc; }
      if (step === 4) { state.doce = value; state.img4 = imgSrc; }

      // Update final summary instantly
      updateSummary();

      // Scroll to next section after a tiny delay to see selection effect
      setTimeout(() => {
        goToSection(step + 2); // step 1 -> section 3, step 4 -> section 6
      }, 600);
    });
  });

  function goToSection(sectionNumber) {
    const nextSection = document.getElementById(`section-${sectionNumber}`);
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function updateSummary() {
    if(state.img1) document.getElementById('res-img-filme1').src = state.img1;
    if(state.img2) document.getElementById('res-img-filme2').src = state.img2;
    if(state.img3) document.getElementById('res-img-salgado').src = state.img3;
    if(state.img4) document.getElementById('res-img-doce').src = state.img4;
  }

  // WhatsApp Button
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  if (btnWhatsapp) {
    btnWhatsapp.addEventListener('click', () => {
      const f1 = state.filme1 || '...';
      const f2 = state.filme2 || '...';
      const s = state.salgado || '...';
      const d = state.doce || '...';
      const text = `Ai amor, eu tô ansiosa pra assistir ${f1} e ${f2} com você, comendo ${s} com ${d}. Até quinta!`;
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    });
  }
});
