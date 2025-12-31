
// Time Initialize
export function updateDateTime() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        
    $('#current-day').text(days[now.getDay()]);
    $('#current-date').text(`${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`);
}

// Overdue Check Function (present to tomorrow)
export function checkIsLate(taskDateStr) {
    const today = new Date().setHours(0,0,0,0);
    const taskDate = new Date(taskDateStr).setHours(0,0,0,0);
    return taskDate < today;
}