/* --- FILE js/main.js ĐẦY ĐỦ TÍNH NĂNG --- */

document.addEventListener('DOMContentLoaded', function() {
    // 1. Cập nhật lời chào (Sáng/Chiều/Tối)
    updateGreeting();

    // 2. Chạy đồng hồ đếm ngược (nếu có)
    if (document.getElementById('countdown')) {
        startCountdown();
    }

    // 3. Chạy lịch học (nếu có)
    if (document.getElementById('mySchedule')) {
        setupSchedule();
    }
});

/* --- CHỨC NĂNG 1: LỜI CHÀO THEO GIỜ --- */
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('greeting');
    
    if (greetingElement) {
        let greetingText = "";
        // Logic kiểm tra giờ
        if (hour >= 5 && hour < 12) {
            greetingText = "CHÀO BUỔI SÁNG ☀️";
        } else if (hour >= 12 && hour < 18) {
            greetingText = "CHÀO BUỔI CHIỀU ⛅";
        } else {
            greetingText = "CHÀO BUỔI TỐI 🌙";
        }
        
        greetingElement.innerText = greetingText;
    }
}

/* --- CHỨC NĂNG 2: ĐỒNG HỒ ĐẾM NGƯỢC --- */
function startCountdown() {
    const examDate = new Date("June 25, 2026 00:00:00").getTime();

    const x = setInterval(function() {
        const now = new Date().getTime();
        const distance = examDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const element = document.getElementById("countdown");
        if (element) {
            if (distance > 0) {
                element.innerHTML = `
                    <div style="font-size: 2.5rem; color: #FFEB3B; line-height: 1; font-weight: bold; margin-bottom: 10px;">
                        ${days} <span style="font-size: 1rem; color: #fff; font-weight: normal; text-transform: uppercase;">ngày</span> 
                    </div>
                    <div style="font-size: 1.4rem; color: #fff; display: flex; justify-content: center; gap: 15px; align-items: baseline;">
                        <div><span style="font-weight: bold; font-size: 1.6rem;">${hours}</span> <span style="font-size: 0.8rem; opacity: 0.8;">giờ</span></div>
                        <div><span style="font-weight: bold; font-size: 1.6rem;">${minutes}</span> <span style="font-size: 0.8rem; opacity: 0.8;">phút</span></div>
                        <div><span style="font-weight: bold; font-size: 1.6rem; color: #FFEB3B;">${seconds}</span> <span style="font-size: 0.8rem; opacity: 0.8;">giây</span></div>
                    </div>
                `;
            } else {
                clearInterval(x);
                element.innerHTML = "Đã đến ngày thi!";
            }
        }
    }, 1000);
}

/* --- CHỨC NĂNG 3: LỊCH HỌC TỰ ĐỘNG --- */
function setupSchedule() {
    const today = new Date();
    const currentDay = today.getDay(); 
    
    // A. Tô màu ngày hôm nay
    const headers = document.querySelectorAll('.schedule-table th');
    const rows = document.querySelectorAll('.schedule-table tbody tr');
    
    headers.forEach((th, index) => {
        if (th.getAttribute('data-day') == currentDay) {
            th.classList.add('today-header');
            th.innerHTML += '<br><span style="font-size:0.8rem">Hôm nay</span>';
            rows.forEach(row => {
                const cells = row.getElementsByTagName('td');
                if (cells[index]) cells[index].classList.add('today-highlight');
            });
        }
    });

    // B. Hiển thị ngày tháng tuần này
    const firstDay = new Date(today);
    const day = today.getDay() || 7; 
    if(day !== 1) firstDay.setHours(-24 * (day - 1));
    
    const lastDay = new Date(firstDay);
    lastDay.setDate(firstDay.getDate() + 6);

    const formatDate = (date) => date.getDate() + '/' + (date.getMonth() + 1);
    const rangeText = `(${formatDate(firstDay)} - ${formatDate(lastDay)})`;
    
    const rangeElement = document.getElementById('currentWeekRange');
    if(rangeElement) rangeElement.innerText = rangeText;

    // C. Tính tuần ôn thi
    const startStudyDate = new Date("January 1, 2025");
    const diffTime = Math.abs(today - startStudyDate);
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7)); 
    
    const weekElement = document.getElementById('weekCount');
    if(weekElement) weekElement.innerText = `🔥 TUẦN ÔN TẬP THỨ ${diffWeeks}`;
}