(() =>{
    'use strict';

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation');

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            // Check textareas for whitespace-only content
            const textareas = form.querySelectorAll('textarea[required]');
            textareas.forEach(textarea => {
                if (textarea.value.trim() === '') {
                    textarea.setCustomValidity('Please enter a valid comment');
                } else {
                    textarea.setCustomValidity('');
                }
            });

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
})();