

document.querySelectorAll('.btn-view').forEach(button => {
    button.addEventListener('click', function() {
        const listContainer = this.previousElementSibling;
        
        listContainer.classList.toggle('list-open');
        
        if (listContainer.classList.contains('list-open')) {
            this.textContent = 'Fermer';
        } else {
            this.textContent = 'Voir Détails';
        }
    });
});