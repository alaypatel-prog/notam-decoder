function decodeNotam() {

    let text =
    document.getElementById("notamInput").value;

    let airport =
    text.match(/A\)([A-Z]{4})/);

    let start =
    text.match(/B\)(\d+)/);

    let end =
    text.match(/C\)(\d+)/);

    let description =
    text.match(/E\)(.*)/s);

    let result = `
    <b>Airport:</b> ${airport ? airport[1] : "Not found"}<br>
    <b>Start:</b> ${start ? start[1] : "Not found"}<br>
    <b>End:</b> ${end ? end[1] : "Not found"}<br><br>
    <b>Description:</b><br>
    ${description ? description[1] : "Not found"}
    `;

    document.getElementById("result").innerHTML =
    result;
}