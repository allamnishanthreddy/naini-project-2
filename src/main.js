import { cars } from './mock-data.js';
import {
    linearSearch,
    bubbleSort,
    RecentlyViewedStack,
    ComparisonQueue
} from '../dsa/dsa-logic.js';

// State Management
let currentCars = [...cars];
const viewedStack = new RecentlyViewedStack(5);
const compQueue = new ComparisonQueue(3);

// DOM Elements
const carGrid = document.getElementById('car-grid');
const searchInput = document.getElementById('car-search');
const searchBtn = document.getElementById('search-btn');
const sortSelect = document.getElementById('car-sort');
const filterBtns = document.querySelectorAll('.filter-btn');
const historyList = document.getElementById('view-history');
const modal = document.getElementById('car-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    console.log("DriveElite: Performance Application Initialized.");
    renderCars(currentCars);
    updateStats('N/A', 'Static', 0);
});

// Rendering Function
function renderCars(data) {
    if (data.length === 0) {
        carGrid.innerHTML = '<div class="placeholder-text">No cars found matching your criteria.</div>';
        return;
    }

    carGrid.innerHTML = data.map(car => `
        <div class="car-card animate-up" data-id="${car.id}">
            <div class="car-img-container">
                <img src="${car.image}" alt="${car.name}">
            </div>
            <div class="car-info">
                <div class="car-details">
                    <span>${car.year}</span>
                    <span class="category-tag">${car.category.toUpperCase()}</span>
                </div>
                <h4>${car.name}</h4>
                <p class="car-price">$${car.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');

    // Add event listeners to new cards
    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('click', () => handleCarClick(card.dataset.id));
    });
}

// Handle Car Interaction
function handleCarClick(id) {
    const car = cars.find(c => c.id == id);
    if (!car) return;

    // Status 3: Update History Stack
    viewedStack.push(car);
    updateHistoryUI();

    // Show Modal
    modalBody.innerHTML = `
        <div class="modal-img">
            <img src="${car.image}" alt="${car.name}">
        </div>
        <div class="modal-info">
            <h2>${car.name}</h2>
            <p class="price-big">$${car.price.toLocaleString()}</p>
            <div class="specs-grid">
                <div class="spec-item"><strong>Speed:</strong> ${car.specs.speed}</div>
                <div class="spec-item"><strong>Engine:</strong> ${car.specs.engine}</div>
                <div class="spec-item"><strong>Torque:</strong> ${car.specs.torque}</div>
                <div class="spec-item"><strong>Year:</strong> ${car.year}</div>
            </div>
            <button class="btn-primary" id="add-compare">Add to Comparison Queue</button>
        </div>
    `;

    modal.style.display = 'block';

    document.getElementById('add-compare').addEventListener('click', () => {
        compQueue.enqueue(car);
        alert(`${car.name} added to comparison queue! (FIFO)`);
    });
}

// Filtering Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // UI Update
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Logic Update
        if (filter === 'all') {
            currentCars = [...cars];
        } else {
            currentCars = cars.filter(c => c.category === filter);
        }

        renderCars(currentCars);
        updateStats('N/A', 'Linear Filter', viewedStack.getStack().length);
    });
});

// Searching Logic (Status 3: Linear Search)
searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const query = searchInput.value;
    const { results, time } = linearSearch(cars, query);
    currentCars = results;
    renderCars(currentCars);
    updateStats(time, 'Linear Search', viewedStack.getStack().length);
});

// Sorting Logic (Status 3: Bubble Sort)
sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    if (value === 'price-low') {
        currentCars = bubbleSort(currentCars, 'price', 'asc');
    } else if (value === 'price-high') {
        currentCars = bubbleSort(currentCars, 'price', 'desc');
    } else if (value === 'year-newest') {
        currentCars = bubbleSort(currentCars, 'year', 'desc');
    } else if (value === 'year-oldest') {
        currentCars = bubbleSort(currentCars, 'year', 'asc');
    }

    renderCars(currentCars);
    updateStats('0.5ms', 'Bubble Sort', viewedStack.getStack().length);
});

// UI Helper Functions
function updateHistoryUI() {
    const history = viewedStack.getStack();
    historyList.innerHTML = history.map(car => `
        <li class="history-item">${car.name} (${car.year})</li>
    `).join('');

    document.getElementById('view-stack-count').textContent = history.length;
}

function updateStats(time, algo, count) {
    document.getElementById('stat-search-time').textContent = isNaN(time) ? time : time + 'ms';
    document.getElementById('stat-sort-algo').textContent = algo;
    document.getElementById('view-stack-count').textContent = count;
}

// Modal closing logic
closeModal.onclick = () => modal.style.display = 'none';
window.onclick = (event) => { if (event == modal) modal.style.display = 'none'; };
