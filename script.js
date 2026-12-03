
let url = "data.json";

let statusText = document.querySelector("#status");
let table = document.querySelector("#enquiriesTable");

async function getEnquiries() {
  try {
    let res = await fetch(url);
    let data = await res.json();

    if (data.length === 0) {
      statusText.textContent = "No enquiries yet.";
      return;
    }

    statusText.textContent = "Total enquiries: " + data.length;

    for (let i = 0; i < data.length; i++) {
      let row = document.createElement("tr");

      addCell(row, data[i].timestamp);
      addCell(row, data[i].name);
      addCell(row, data[i].contact);
      addCell(row, data[i].qualification);
      addCell(row, data[i].course);
      addCell(row, data[i].enquiry);

      table.appendChild(row);
    }
  } catch (error) {
    statusText.textContent = "Sorry, enquiries could not be loaded.";
    console.log(error);
  }
}

function addCell(row, text) {
  let td = document.createElement("td");
  td.textContent = text;
  row.appendChild(td);
}

getEnquiries();
