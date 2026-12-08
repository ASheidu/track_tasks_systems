// PHP loads all task data and processes forms. This only enhances the dialog UI.
var taskEditor = document.querySelector('.task-editor');

if (taskEditor && typeof taskEditor.showModal === 'function') {
    // The open attribute provides an in-page form when JavaScript is unavailable.
    taskEditor.removeAttribute('open');
    taskEditor.showModal();

    var invalidField = taskEditor.querySelector('[aria-invalid="true"]');
    var titleField = taskEditor.querySelector('[name="title"]');
    if (invalidField) {
        invalidField.focus();
    } else if (titleField) {
        titleField.focus();
    } else {
        taskEditor.querySelector('a[href="tasks.php"]').focus();
    }

    taskEditor.addEventListener('cancel', function (event) {
        event.preventDefault();
        window.location.assign('tasks.php');
    });
}

// Error-summary links move keyboard focus to the field that needs correction.
document.querySelectorAll('.task-error-summary a').forEach(function (link) {
    link.addEventListener('click', function (event) {
        var field = document.getElementById(link.getAttribute('href').slice(1));
        if (field) {
            event.preventDefault();
            field.focus();
        }
    });
});

// Only show scrolling instructions when the table is wider than its region.
var taskTableRegion = document.getElementById('task-table-region');
var taskScrollHelp = document.getElementById('task-scroll-help');

function updateTaskScrollHelp() {
    if (taskTableRegion && taskScrollHelp) {
        var needsScroll = taskTableRegion.scrollWidth > taskTableRegion.clientWidth;
        taskScrollHelp.hidden = !needsScroll;
        if (needsScroll) {
            taskTableRegion.setAttribute('aria-describedby', 'task-scroll-help');
        } else {
            taskTableRegion.removeAttribute('aria-describedby');
        }
    }
}

updateTaskScrollHelp();
window.addEventListener('resize', updateTaskScrollHelp);
