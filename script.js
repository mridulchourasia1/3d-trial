document.addEventListener('DOMContentLoaded', function () {
    const splineModal = document.getElementById('splineModal');
    const openModalBtn = document.querySelector('.open-modal-btn');
    const closeModalBtn = document.querySelector('.close-btn');

    function openSplineModal() {
        if (splineModal) {
            splineModal.classList.add('show');
        }
    }

    function closeSplineModal() {
        if (splineModal) {
            splineModal.classList.remove('show');
        }
    }

    if (openModalBtn) {
        openModalBtn.addEventListener('click', openSplineModal);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeSplineModal);
    }

    window.addEventListener('click', function(event) {
        if (event.target === splineModal) {
            closeSplineModal();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeSplineModal();
        }
    });

    console.log('3D Spline Viewer loaded successfully!');
});