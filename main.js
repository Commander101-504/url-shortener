const form = document.querySelector('#shortenForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const inputUrl = formData.get('urlInput');
  console.log(`Submitted URL: ${inputUrl}`);

  fetch('/api/shorten', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url: inputUrl,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      const shortUrl = `https://fullstackurlshortener-prma--3000--a1dfa3cf.local-credentialless.webcontainer.io/${data.shortCode}`;

      document.querySelector('#result').textContent = shortUrl;
      document.querySelector('#result').href = shortUrl;
    })
    .catch((error) => {
      document.querySelector('#result').innerText =
        'Request failed: ' + error.message;
    });
});

// TESTING CODE
// fetch('/api/shorten', {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   body: JSON.stringify({
//     url: 'https://google.com',
//   }),
// })
//   .then((response) => response.json())
//   .then((data) => {
//     document.body.innerText = JSON.stringify(data, null, 2);
//   })
//   .catch((error) => {
//     document.body.innerText = 'Request failed: ' + error.message;
//   });
