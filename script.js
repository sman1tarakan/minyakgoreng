function openModal(id) {
    document.getElementById(id).style.display = "flex";
  }

  function closeModal(id) {
    document.getElementById(id).style.display = "none";
  }

  // Menutup popup jika klik di luar kotak
  window.onclick = function(e) {
    const popups = document.querySelectorAll('.modal-overlay');
    popups.forEach(p => {
      if (e.target === p) p.style.display = "none";
    });
  }