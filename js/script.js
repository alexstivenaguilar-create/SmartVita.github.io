$(document).ready(function () {
  
  // 1. Initialize jQuery DataTables (if table exists)
  if ($('#beneficiosTable').length > 0) {
    $('#beneficiosTable').DataTable({
      responsive: true,
      pageLength: 5,
      lengthMenu: [5, 10, 25, 50],
      language: {
        processing: "Procesando...",
        search: "Buscar:",
        lengthMenu: "Mostrar _MENU_ registros",
        info: "Mostrando del _START_ al _END_ de _TOTAL_ registros",
        infoEmpty: "Mostrando 0 al 0 de 0 registros",
        infoFiltered: "(filtrado de _MAX_ registros totales)",
        infoPostFix: "",
        loadingRecords: "Cargando...",
        zeroRecords: "No se encontraron resultados",
        emptyTable: "Ningún dato disponible en esta tabla",
        paginate: {
          first: "Primero",
          previous: "Anterior",
          next: "Siguiente",
          last: "Último"
        },
        aria: {
          sortAscending: ": Activar para ordenar la columna de manera ascendente",
          sortDescending: ": Activar para ordenar la columna de manera descendente"
        }
      }
    });
  }

  // 2. Initialize Leaflet Map (if map container exists)
  if ($('#map').length > 0) {
    // San Salvador Central coordinates (approx. Salvador del Mundo monument)
    var lat = 13.7013;
    var lng = -89.2244;
    
    // Create the map and set view
    var map = L.map('map').setView([lat, lng], 15);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contribuyentes'
    }).addTo(map);

    // Add marker
    var marker = L.marker([lat, lng]).addTo(map);
    
    // Bind tooltip/popup
    marker.bindPopup("<b>Smart Vita</b><br>Instituto Tecnológico de El Salvador.<br>¡Visítanos!").openPopup();
  }

  // 3. Contact Form Validation
  var contactForm = $('#contactForm');
  if (contactForm.length > 0) {
    contactForm.on('submit', function (event) {
      // Prevent default submit if form is invalid
      if (!this.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        contactForm.addClass('was-validated');
      } else {
        event.preventDefault(); // Prevent page refresh for simulation
        
        // Show success alert
        var successAlert = $('#success-alert');
        successAlert.removeClass('d-none');
        
        // Scroll to top of the alert
        $('html, body').animate({
          scrollTop: successAlert.offset().top - 100
        }, 500);

        // Reset form inputs and validation state
        contactForm[0].reset();
        contactForm.removeClass('was-validated');

        // Automatically hide alert after 8 seconds
        setTimeout(function() {
          successAlert.addClass('d-none');
        }, 8000);
      }
    });
  }

  // 4. Newsletter Form Interaction
  var newsletterForm = $('#newsletter-form');
  if (newsletterForm.length > 0) {
    newsletterForm.on('submit', function (event) {
      event.preventDefault();
      alert('¡Gracias por suscribirte al boletín de Smart Vita! Te mantendremos informado de todos nuestros avances tecnológicos.');
      newsletterForm[0].reset();
    });
  }

});
