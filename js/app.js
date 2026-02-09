let time = document.getElementById("time");
let date = document.getElementById("date");
let ampm = document.getElementById("ampm");
let day = document.getElementById("day");

var weekdays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var monthList = ["January","February","March","April","May","June","July","August","September","October","November","December"]

function clock(){
    
    let now = new Date()
    
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    let mnt = now.getMonth();
    let year = now.getFullYear();
    let dt = now.getDate();
    let dy = now.getDay();
   
    let amPm = "AM";
    
    if (h >= 12) {
        amPm = "PM";
    }
    if (h > 12) {
        h -= 12;
    }
    if (h == 0) {
        h = 12;
    }
    if (m < 10) {
        m = "0" + m;
    }
    if (s < 10) {
        s = "0" + s;
    }

    time.innerText = h + ":" + m + ":" + s;
    ampm.innerText = amPm;
    date.innerText = monthList[mnt] + " " + dt + "," + " " + year;
    day.innerText = weekdays[dy];
}
clock()
setInterval(clock,1000)
