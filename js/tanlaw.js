
/* Deadline */
const deadline1 = document.getElementById('dead-time1')
const comp1 = document.getElementById('comp1')
const deadline2 = document.getElementById('dead-time2')
const comp2 = document.getElementById('comp2')
const deadline4 = document.getElementById('dead-time4')
const comp4 = document.getElementById('comp4')
const deadline6 = document.getElementById('dead-time6')
const comp6 = document.getElementById('comp6')

const tanFunc = () => {
    const today = new Date();

    // Dead time competition
    const deadTime1 = new Date(2026, 2, 20);
    const deadTime2 = new Date(2026, 3, 4);
    const deadTime4 = new Date(2026, 2, 15);
    const deadTime6 = new Date(2026, 2, 31);

    // Comp date breaks
    const comp1Date = Math.ceil((deadTime1 - today) / (1000 * 60 * 60 * 24));
    const comp2Date = Math.ceil((deadTime2 - today) / (1000 * 60 * 60 * 24));
    const comp4Date = Math.ceil((deadTime4 - today) / (1000 * 60 * 60 * 24));
    const comp6Date = Math.ceil((deadTime6 - today) / (1000 * 60 * 60 * 24));

    if(comp1Date < 0) {
      comp1.style.display = 'none'
    }
    if(comp2Date < 0) {
      comp2.style.display = 'none'
    }
    if(comp4Date < 0) {
      comp4.style.display = 'none'
    }
    if(comp6Date < 0) {
      comp6.style.display = 'none'
    }
    
    // competition
    deadline1.innerHTML = `${comp1Date} kun`
    deadline2.innerHTML = `${comp2Date} kun`
    deadline4.innerHTML = `${comp4Date} kun`
    deadline6.innerHTML = `${comp6Date} kun`

    setTimeout(time, 1000)
}

tanFunc()