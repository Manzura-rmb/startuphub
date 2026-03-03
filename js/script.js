/* Nav */
const nav = document.getElementById('nav')
const dropdownBtn = document.getElementById('dropdownBtn')
const overlay = document.getElementById('overlay')

dropdownBtn.addEventListener('click', () => {
    if(nav.style.display === 'flex') {
        nav.style.display = "none";
        dropdownBtn.innerHTML = '<i class="fas fa-bars bars"></i>';
    } else {
        nav.style.display = "flex";
        dropdownBtn.innerHTML = '<i class="fas fa-times"></i>';
      }
  overlay.classList.toggle('hidden')
})

overlay.addEventListener('click', () => {
    overlay.classList.add('hidden')
    if(nav.style.display === 'flex') {
        nav.style.display = "none";
        dropdownBtn.innerHTML = '<i class="fas fa-bars bars"></i>';
    }
})