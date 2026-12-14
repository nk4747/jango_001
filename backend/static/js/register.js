document.getElementById('registerForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const form = e.target;
    const username = form.querySelector('#username').value.trim();
    const email = form.querySelector('#email').value.trim();
    const password = form.querySelector('#password').value;

    const messageEl = document.getElementById('message');
    messageEl.textContent = '';
    messageEl.className = 'mt-3 text-center';

    try {
        // Важно: в продакшене лучше использовать относительный путь, а не хардкод порта
        const response = await fetch('/api/register/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': form.querySelector('input[name="csrfmiddlewaretoken"]').value,
            },
            credentials: 'same-origin',
            body: JSON.stringify({ username, email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            messageEl.textContent = 'Регистрация успешна!';
            messageEl.classList.add('text-success');
        } else {
            // DRF обычно возвращает ошибки в поле non_field_errors или по полям
            const errors = data.non_field_errors || data.username || data.email || data.password || ['Ошибка регистрации'];
            messageEl.textContent = Array.isArray(errors) ? errors.join('; ') : errors;
            messageEl.classList.add('text-danger');
        }
    } catch (err) {
        messageEl.textContent = 'Произошла ошибка соединения. Проверьте консоль.';
        messageEl.classList.add('text-danger');
        console.error(err);
    }
});