const bookNow = document.getElementById('bookNow');

bookNow.addEventListener('click', () => {
  window.location.href = "booking.html";
});
document.getElementById('searchForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const query = document.getElementById('searchInput').value;
        const resultsContainer = document.getElementById('searchResults');
        resultsContainer.innerHTML = '';

        if (query.trim() === '') {
            resultsContainer.innerHTML = '<p>Please enter a search term.</p>';
            return;
        }

        // Example search logic (replace with actual search logic)
        const properties = [
            'Phone',
            'Property 2',
            'Property 3'
        ];

        const filteredProperties = properties.filter(property =>
            property.toLowerCase().includes(query.toLowerCase())
        );

        if (filteredProperties.length === 0) {
            resultsContainer.innerHTML = '<p>No properties found.</p>';
        } else {
            const ul = document.createElement('ul');
            filteredProperties.forEach(property => {
                const li = document.createElement('li');
                li.textContent = property;
                ul.appendChild(li);
            }); 
            resultsContainer.appendChild(ul);
        }
    });

     document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!name || !service || !date || !time) {
      alert('Please fill in all fields.');
      return;
    }

    alert(`Appointment booked successfully!\nName: ${name}\nService: ${service}\nDate: ${date}\nTime: ${time}`);
    document.getElementById('bookingForm').reset();
  });