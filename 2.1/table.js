function createTableWithInnerHTML() {
    const container = document.getElementById('tableContainer');
    let tableHTML = '<table border="1">';
  
    // Add header row
    tableHTML += '<thead><tr><th>Name</th><th>Age</th></tr></thead>';
  
    // Add data rows
    tableHTML += '<tbody>';
    const data = [
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 25 }
    ];
  
    data.forEach(item => {
      tableHTML += `<tr><td>${item.name}</td><td>${item.age}</td></tr>`;
    });
    tableHTML += '</tbody>';
  
    tableHTML += '</table>';
    container.innerHTML = tableHTML;
  }