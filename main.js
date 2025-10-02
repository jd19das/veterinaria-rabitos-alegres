document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs and hide all contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));

            // Add active class to the clicked tab and show the corresponding content
            this.classList.add('active');
            const targetContent = document.querySelector(`#${this.dataset.target}`);
            targetContent.classList.add('active');
        });
    });
});