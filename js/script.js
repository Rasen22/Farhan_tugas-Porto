// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', function () {

  // ----------------------------------------
  // 1. SET USER NAME (JavaScript fills "Hi Name")
  // ----------------------------------------
  const userName = 'Harfi';
  const userNameEl = document.getElementById('userName');
  if (userNameEl) {
    userNameEl.textContent = userName;
  }

  // ----------------------------------------
  // 2. NAVBAR TOGGLE (Mobile)
  // ----------------------------------------
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('show');
    });
  }

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('show');
    });
  });

  // ----------------------------------------
  // 3. ACTIVE NAV LINK ON SCROLL
  // ----------------------------------------
  const sections = document.querySelectorAll('.section');
  const navLinkEls = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinkEls.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // ----------------------------------------
  // 4. FORM VALIDATION & SUBMIT
  // ----------------------------------------
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Get values
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const tanggalLahir = document.getElementById('tanggalLahir').value;
    const jenisKelaminEl = document.querySelector('input[name="jenisKelamin"]:checked');
    const jenisKelamin = jenisKelaminEl ? jenisKelaminEl.value : '';
    const phone = document.getElementById('phone').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    let isValid = true;

    // Validate Nama
    if (nama === '') {
      showError('nama', 'namaError', 'Nama wajib diisi.');
      isValid = false;
    }

    // Validate Email
    if (email === '') {
      showError('email', 'emailError', 'Email wajib diisi.');
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError('email', 'emailError', 'Format email tidak valid.');
      isValid = false;
    }

    // Validate Tanggal Lahir
    if (tanggalLahir === '') {
      showError('tanggalLahir', 'tanggalLahirError', 'Tanggal lahir wajib diisi.');
      isValid = false;
    }

    // Validate Jenis Kelamin
    if (jenisKelamin === '') {
      showErrorText('jenisKelaminError', 'Jenis kelamin wajib dipilih.');
      isValid = false;
    }

    // Validate Phone
    if (phone === '') {
      showError('phone', 'phoneError', 'Nomor telepon wajib diisi.');
      isValid = false;
    } else if (!isValidPhone(phone)) {
      showError('phone', 'phoneError', 'Nomor telepon harus berupa angka (min 10 digit).');
      isValid = false;
    }

    // Validate Pesan
    if (pesan === '') {
      showError('pesan', 'pesanError', 'Pesan wajib diisi.');
      isValid = false;
    }

    // If valid, display the data
    if (isValid) {
      displayOutput(nama, email, tanggalLahir, jenisKelamin, phone, pesan);

      // Update homepage greeting with the submitted name
      if (userNameEl) {
        userNameEl.textContent = nama;
      }

      form.reset();
    }
  });

  // ----------------------------------------
  // HELPER FUNCTIONS
  // ----------------------------------------
  function isValidEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function isValidPhone(phone) {
    var re = /^[0-9]{10,15}$/;
    return re.test(phone);
  }

  function showError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) input.classList.add('input-error');
    if (error) error.textContent = message;
  }

  function showErrorText(errorId, message) {
    var error = document.getElementById(errorId);
    if (error) error.textContent = message;
  }

  function clearErrors() {
    // Remove input-error class from all inputs/textareas
    document.querySelectorAll('.input-error').forEach(function (el) {
      el.classList.remove('input-error');
    });
    // Clear all error messages
    document.querySelectorAll('.error-msg').forEach(function (el) {
      el.textContent = '';
    });
  }

  function displayOutput(nama, email, tanggalLahir, jenisKelamin, phone, pesan) {
    var outputTime = document.getElementById('outputTime');
    var outputContent = document.getElementById('outputContent');

    // Current time
    var now = new Date();
    outputTime.textContent = 'Current time : ' + now.toString();

    // Build output HTML
    outputContent.innerHTML =
      '<p><strong>Nama : </strong>' + escapeHtml(nama) + '</p>' +
      '<p><strong>Email : </strong>' + escapeHtml(email) + '</p>' +
      '<p><strong>Tanggal Lahir : </strong>' + tanggalLahir + '</p>' +
      '<p><strong>Jenis Kelamin : </strong>' + jenisKelamin + '</p>' +
      '<p><strong>Phone : </strong>' + escapeHtml(phone) + '</p>' +
      '<p><strong>Pesan : </strong>' + escapeHtml(pesan) + '</p>';
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

});
