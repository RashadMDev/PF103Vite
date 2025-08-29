const baseURL = 'http://localhost:3000';
const myForm = document.getElementById('register-form');

// Use Yup from CDN
const yup = window.yup;

// Registration schema
const registerSchema = yup.object().shape({
      username: yup.string().required('Username is required').min(3, 'Username must be at least 3 characters'),
      email: yup.string().email('Invalid email').required('Email is required'),
      password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
});


async function createUser(newUser) {
      try {
            const res = await axios.post(`${baseURL}/users`, newUser);
            Swal.fire({
                  position: "top-end",
                  icon: "success",
                  title: "User registered successfully",
                  showConfirmButton: false,
                  timer: 20000
            }).then(() => {
                  window.location.href = 'login.html';
            });
      } catch (error) {
            console.error(error);
      }
}



myForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const newUser = {
            username: myForm.username.value,
            email: myForm.email.value,
            password: myForm.password.value
      };

      // Validate with Yup
      registerSchema.validate(newUser, { abortEarly: false })
            .then(() => {
                  createUser(newUser);
            })
            .catch((err) => {
                  // Show validation errors
                  Swal.fire({
                        icon: 'error',
                        title: 'Validation Error',
                        html: err.errors.join('<br>'),
                  });
            });
});
