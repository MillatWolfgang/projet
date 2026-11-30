        document.querySelectorAll('.liens a').forEach(function (lien) {
            lien.addEventListener('click', function () {
                document.getElementById('menu-toggle').checked = false;
            });
        });
