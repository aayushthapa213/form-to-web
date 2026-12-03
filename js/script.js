const OpenSheetAPI =
  "https://opensheet.elk.sh/1_EIor0XIWYvlhDpT-uFiKJAm8X7Tu1eUQv3GjBUp3Y0/Form+responses+1";

async function getEnquiries() {
  try {
    const response = await fetch(OpenSheetAPI);

    if (!response.ok) {
      throw new Error("Failed to fetch enquiries");
    }

    const data = await response.json();

    const tableBody = document.getElementById("enquiriesTable");

    // Clear existing rows before adding new ones
    tableBody.innerHTML = "";

    data.forEach(function (person) {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = person["Full Name"];

      const contactCell = document.createElement("td");
      contactCell.textContent = person["Contact Number"];

      const qualificationCell = document.createElement("td");
      qualificationCell.textContent =
        person["Latest Educational Qualification"];

      const courseCell = document.createElement("td");
      courseCell.textContent = person["Course of Interest"];

      const enquiryCell = document.createElement("td");
      enquiryCell.textContent = person["Any questions or enquiries?"];

      row.appendChild(nameCell);
      row.appendChild(contactCell);
      row.appendChild(qualificationCell);
      row.appendChild(courseCell);
      row.appendChild(enquiryCell);

      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getEnquiries();
