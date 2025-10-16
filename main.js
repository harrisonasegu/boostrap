// update date
function updateDateTime() {
    const now = new Date();
    // date format
    const options = {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    };
    document.getElementById("date").textContent = now.toLocaleDateString(undefined, options);
}
updateDateTime();