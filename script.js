// Google Sheet (linked to the Google Form) read through OpenSheet
let url =
  "https://opensheet.elk.sh/1_EIor0XIWYvlhDpT-uFiKJAm8X7Tu1eUQv3GjBUp3Y0/Form+responses+1";

let statusText = document.querySelector("#status");
let table = document.querySelector("#enquiriesTable");

async function getEnquiry() {
  try {
    let res = await fetch(url);

    if (!res.ok) {
      throw new Error("Failed to fetch enquiries");
    }

    let data = await res.json();

    if (data.length === 0) {
      statusText.textContent = "No response found yet.";
      return;
    }

    // New form responses are added at the bottom of the sheet,
    // so the last row is the response that was just submitted.
    let latest = data[data.length - 1];

    statusText.textContent = "Here is your response:";

    let row = document.createElement("tr");

    addCell(row, latest["Timestamp"]);
    addCell(row, latest["Full Name"]);
    addCell(row, latest["Contact Number"]);
    addCell(row, latest["Latest Educational Qualification"]);
    addCell(row, latest["Course of Interest"]);
    addCell(row, latest["Any questions or enquiries?"]);

    table.appendChild(row);
  } catch (err) {
    statusText.textContent = "Sorry, your response could not be loaded.";
    console.log(err);
  }
}

function addCell(row, text) {
  let td = document.createElement("td");
  td.textContent = text;
  row.appendChild(td);
}

getEnquiry();
