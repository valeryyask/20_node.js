document.addEventListener('DOMContentLoaded', () => {
    const editName = document.getElementById('editName');
    const editPhone = document.getElementById('editPhone');
    const btnDelete = document.getElementById('btnDelete');

    const disableDeleteBtn = () => {
        if (btnDelete) btnDelete.disabled = true;
    };

    if (editName && editPhone) {
        editName.addEventListener('input', disableDeleteBtn);
        editPhone.addEventListener('input', disableDeleteBtn);
    }
});