const baseURL = 'http://localhost:3000';
const myForm = document.getElementById('login-form');

async function loginUser(email, password) {
      try {
            const res = await axios.get(`${baseURL}/users`);
            const userData = res.data;
            const user = userData.find(user => user.email === email && user.password === password);
            if (user) {
                  Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Logged in successfully",
                        showConfirmButton: false,
                        timer: 1500
                  }).then(() => {
                        window.location.href = 'index.html';
                  });
                  localStorage.setItem('loggedInUser', JSON.stringify(user));
            } else {
                  Swal.fire({
                        position: "top-end",
                        icon: "error",
                        title: "Invalid email or password",
                        showConfirmButton: false,
                        timer: 1500
                  });
            }

      } catch (error) {
            console.error(error);
      }

}


myForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.querySelector('#email').value;
      const password = document.querySelector('#password').value;
      loginUser(email, password);
      localStorage.setItem('loggedInUser', JSON.stringify({ email }));
});


