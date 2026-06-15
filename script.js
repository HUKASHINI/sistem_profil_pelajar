document.getElementById("profilForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nama =
    document.getElementById("nama").value;

    const program =
    document.getElementById("program").value;

    const email =
    document.getElementById("email").value;

    document.getElementById("output").innerHTML = `
        <h3>Maklumat Pelajar</h3>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Program:</strong> ${program}</p>
        <p><strong>Email:</strong> ${email}</p>
    `;
});