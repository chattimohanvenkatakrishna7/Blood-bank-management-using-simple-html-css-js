document.getElementById('donorForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let name = document.getElementById('name').value;
  let age = parseInt(document.getElementById('age').value);
  let bloodGroup = document.getElementById('bloodGroup').value;
  let contact = document.getElementById('contact').value;

  if (age < 18) {
    alert('Donor must be 18 or older.');
    return;
  }

  let donor = { name, age, bloodGroup, contact };

  let donors = JSON.parse(localStorage.getItem('donors')) || [];
  donors.push(donor);
  localStorage.setItem('donors', JSON.stringify(donors));
  alert('Donor Registered!');
  this.reset();
  displayDonors();
});

function displayDonors() {
  let donorList = document.getElementById('donorList');
  donorList.innerHTML = "<h3>Donor List:</h3>";
  let donors = JSON.parse(localStorage.getItem('donors')) || [];
  donors.forEach(d => {
    donorList.innerHTML += `<p>${d.name} - ${d.bloodGroup} - ${d.contact}</p>`;
  });
}

document.getElementById('searchGroup').addEventListener('input', function() {
  let group = this.value.toUpperCase();
  let donors = JSON.parse(localStorage.getItem('donors')) || [];
  let results = donors.filter(d => d.bloodGroup === group);
  let resultBox = document.getElementById('searchResults');
  resultBox.innerHTML = "<h3>Matching Donors:</h3>";
  results.forEach(d => {
    resultBox.innerHTML += `<p>${d.name} - ${d.contact}</p>`;
  });
});

window.onload = displayDonors;
