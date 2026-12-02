const OpenSheetAPI =
  "https://opensheet.elk.sh/1_EIor0XIWYvlhDpT-uFiKJAm8X7Tu1eUQv3GjBUp3Y0/Form+responses+1";

async function getEnquiries() {
  try {
    const response = await fetch(OpenSheetAPI);

    if (!response.ok) {
      throw new Error("Failed to fetch enquiries");
    }

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getEnquiries();
