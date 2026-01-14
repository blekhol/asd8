document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("kuldes").addEventListener("click", function(event) {
        event.preventDefault();

        if (document.getElementById("nev").value && document.getElementById("email").value && document.getElementById("password").value) {
            document.getElementById("sikeres").style.display = "block";
            setTimeout(function () {
                document.getElementById("sikeres").style.display = "none";
            }, 2000);
        } else {
            alert("Töltse ki az összes mezőt!");
        }

        document.getElementById("nev").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
    });
})