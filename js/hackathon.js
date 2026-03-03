
/* Deadline */
const deadline3 = document.getElementById('dead-time3')
const comp3 = document.getElementById('comp3')

const hackFunc = () => {
    const today = new Date();

    // Dead time competition
    const deadTime3 = new Date(2026, 2, 16);

    // Comp date breaks
    const comp3Date = Math.ceil((deadTime3 - today) / (1000 * 60 * 60 * 24));

    if(comp3Date < 0) {
      comp3.style.display = 'none'
    }
    
    // 1-competition
    deadline3.innerHTML = `${comp3Date} kun`

    setTimeout(time, 1000)
}

hackFunc()