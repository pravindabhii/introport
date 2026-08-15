const formData = {
    access_key: "f88ea6f7-ef12-40f1-ba66-acbe7e055d7f",
    name: "Test",
    email: "test@test.com",
    message: "Test message"
};

fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
})
.then(response => response.text())
.then(text => console.log(text))
.catch(error => console.error(error));
