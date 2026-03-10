function navTo(id, bgImage = null) {
    // Update active nav link
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase().includes(id.substring(0,3))) btn.classList.add('active');
    });

    // Switch pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
    });

    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        target.style.display = (id === 'home') ? 'flex' : 'block';

        // Dynamic background for specific destinations
        if (id === 'details' && bgImage) {
            target.style.background = `linear-gradient(rgba(10, 25, 49, 0.8), rgba(10, 25, 49, 0.8)), url('${bgImage}') center/cover no-repeat fixed`;
        }
    }
    window.scrollTo(0, 0);
}

// 12 Destination Cities
const cities = [
    { name: 'Pakistan', img: 'https://i.pinimg.com/1200x/21/26/5f/21265fa5995bcd3866243cdec09e74ff.jpg' },
    { name: 'Brazil', img: 'https://i.pinimg.com/736x/ee/df/9f/eedf9f815091dcfe301b458f0f941828.jpg' },
    { name: 'Qatar', img: 'https://i.pinimg.com/1200x/d4/7a/30/d47a304cd7d0688b2fb3e4dde9edd7e8.jpg' },
    { name: 'Saudi Arabia', img: 'https://i.pinimg.com/736x/6a/26/f8/6a26f89a33555ba6c6bc25ffff802973.jpg' },
    { name: 'China', img: 'https://i.pinimg.com/1200x/c2/d6/5b/c2d65bd0c5b8bbfb53fdd37a4005776d.jpg' },
    { name: 'Malaysia', img: 'https://i.pinimg.com/736x/c6/21/98/c621987844f703520e31e4cc0db30f50.jpg' },
    { name: 'Switzerland', img: 'https://i.pinimg.com/736x/38/1e/71/381e714ee60f8c08d1a5b41d3a0b776f.jpg' }, 
    { name: 'Turkey', img: 'https://i.pinimg.com/1200x/ab/37/84/ab37845ab50561c6226722df5a6b1339.jpg' },
    { name: 'Spain', img: 'https://i.pinimg.com/736x/4d/ed/02/4ded02b55ca28b9170b40c39708cfee6.jpg' },
    { name: 'Tokyo', img: 'https://i.pinimg.com/1200x/dc/12/01/dc12011c464a71a27804617a107135e0.jpg' },
    { name: 'Norway', img: 'https://i.pinimg.com/736x/17/fa/76/17fa764b541d55080003f9e8d33c949b.jpg'},
    { name: 'Greece', img: 'https://i.pinimg.com/1200x/c3/e9/05/c3e905efcee550f08643903e7acfe21b.jpg'}
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('dest-grid');
    if (grid) {
        cities.forEach(city => {
            const card = document.createElement('div');
            card.className = 'dest-card';
            card.innerHTML = `<img src="${city.img}"><h3>${city.name.toUpperCase()}</h3>`;
            card.onclick = () => navTo('details', city.img);
            grid.appendChild(card);
        });
    }
});

function handleMessage(btn) {
    const parent = btn.closest('.mandatory-form');
    const inputs = parent.querySelectorAll('input, textarea');
    let filled = true;

    inputs.forEach(i => {
        if (i.value.trim() === "") {
            filled = false;
            i.style.borderBottom = "2px solid #ff4d4d";
        } else {
            i.style.borderBottom = "1px solid #ccc";
        }
    });

    if (!filled) {
        btn.innerText = "INCORRECT MESSAGE";
        btn.classList.add('btn-error');
        setTimeout(() => {
            btn.innerText = "DISPATCH MESSAGE";
            btn.classList.remove('btn-error');
        }, 2000);
    } else {
        btn.innerText = "DISPATCHED";
        btn.style.background = "#2D5A27";
    }
}

function handleBooking(btn) {
    const parent = btn.closest('.glass-panel');
    const inputs = parent.querySelectorAll('input');
    let filled = true;

    inputs.forEach(i => {
        if (i.value.trim() === "") {
            filled = false;
            i.style.borderBottom = "2px solid #ff4d4d";
        } else {
            i.style.borderBottom = "1px solid #ccc";
        }
    });

    if (!filled) {
        btn.innerText = "INCORRECT MESSAGE";
        btn.classList.add('btn-error');
        setTimeout(() => {
            btn.innerText = "SECURE RESERVATION";
            btn.classList.remove('btn-error');
        }, 2000);
    } else {
        btn.innerText = "RESERVATION SECURED";
        btn.style.background = "#2D5A27";
        setTimeout(() => navTo('home'), 2000);
    }
}