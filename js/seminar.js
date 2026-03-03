
/* Deadline */
const deadline5 = document.getElementById('dead-time5')
const comp5 = document.getElementById('comp5')

const semFunc = () => {
    const today = new Date();

    // Dead time competition
    const deadTime5 = new Date(2026, 3, 30);

    // Comp date breaks
    const comp5Date = Math.ceil((deadTime5 - today) / (1000 * 60 * 60 * 24));

    if(comp5Date < 0) {
      comp5.style.display = 'none'
    }
    
    //competition
    deadline5.innerHTML = `${comp5Date} kun`

    setTimeout(time, 1000)
}

semFunc()