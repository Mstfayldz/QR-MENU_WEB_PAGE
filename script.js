// Select modal elements
const modal = document.getElementById('itemModal');
const closeModalButton = document.getElementById('closeModal');
const modalName = document.getElementById('modalName');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');

// Select all menu item cards
const menuItems = document.querySelectorAll('.menu-item-card');

// Add click event listener to each menu item
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        // Get data from the clicked item
        const name = item.dataset.name;
        const description = item.dataset.description;
        const price = item.dataset.price;
        
        // Update modal content
        modalName.textContent = name;
        modalDescription.textContent = description;
        modalPrice.textContent = price;
        
        // Show the modal
        modal.classList.remove('hidden');
    });
});

// Add click event listener to the close button
closeModalButton.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Add click event listener to the window to close the modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.add('hidden');
    }
});
