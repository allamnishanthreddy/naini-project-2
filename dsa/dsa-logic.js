/**
 * DSA Logic for Naini Project 2 - Interactive Car Gallery
 * Academic Requirements: List/Array, Stack, Queue, Searching, Sorting
 */

// 1. Array / List Concepts: Using Array.prototype methods and custom iterators
export const displayRecords = (data) => {
    console.log("DSA: Displaying records using Array mapping.");
    return data.map(item => ({ ...item }));
};

// 2. Stack Implementation (LIFO): Recently Viewed History
export class RecentlyViewedStack {
    constructor(limit = 5) {
        this.items = [];
        this.limit = limit;
    }

    push(car) {
        // Remove if already exists (move to top)
        this.items = this.items.filter(item => item.id !== car.id);
        this.items.push(car);
        if (this.items.length > this.limit) {
            this.items.shift();
        }
        console.log("DSA: Stack Push (Recently Viewed) -", car.name);
    }

    getStack() {
        return [...this.items].reverse(); // LIFO display
    }

    isEmpty() {
        return this.items.length === 0;
    }
}

// 3. Queue Implementation (FIFO): Comparison Queue
export class ComparisonQueue {
    constructor(limit = 3) {
        this.items = [];
        this.limit = limit;
    }

    enqueue(car) {
        if (this.items.length >= this.limit) {
            console.log("DSA: Queue Full, Dequeuing first item.");
            this.items.shift(); // FIFO: Remove oldest
        }
        this.items.push(car);
        console.log("DSA: Queue Enqueue (Comparison) -", car.name);
    }

    getQueue() {
        return this.items;
    }
}

// 4. Searching Techniques: Linear Search (for filtering)
export const linearSearch = (data, query) => {
    const startTime = performance.now();
    const results = data.filter(car =>
        car.name.toLowerCase().includes(query.toLowerCase()) ||
        car.category.toLowerCase().includes(query.toLowerCase())
    );
    const endTime = performance.now();
    console.log(`DSA: Linear Search completed in ${(endTime - startTime).toFixed(4)}ms`);
    return { results, time: (endTime - startTime).toFixed(4) };
};

// 5. Sorting Algorithms: Bubble Sort (Sorting by Price or Year)
export const bubbleSort = (data, key, order = 'asc') => {
    const arr = [...data];
    const n = arr.length;
    let swapped;

    console.log(`DSA: Starting Bubble Sort by ${key} (${order})`);

    for (let i = 0; i < n - 1; i++) {
        swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            let shouldSwap = false;
            if (order === 'asc') {
                if (arr[j][key] > arr[j + 1][key]) shouldSwap = true;
            } else {
                if (arr[j][key] < arr[j + 1][key]) shouldSwap = true;
            }

            if (shouldSwap) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }

    return arr;
};

// 6. Sorting Algorithms: Quick Sort (Alternative sorting)
export const quickSort = (data, key) => {
    if (data.length <= 1) return data;

    const pivot = data[0];
    const left = [];
    const right = [];

    for (let i = 1; i < data.length; i++) {
        if (data[i][key] < pivot[key]) {
            left.push(data[i]);
        } else {
            right.push(data[i]);
        }
    }

    return [...quickSort(left, key), pivot, ...quickSort(right, key)];
};
