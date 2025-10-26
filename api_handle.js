addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const apiUrl = 'https://api.ailabapi.com/api/portrait/analysis/skin-disease-detection';
  
  const formData = await request.formData();
  
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'ailabapi-api-key': 'BUHBFFNWqbMzpMSeaXGZByTdZcLUGxppUm'
    },
    body: formData
  });

  const data = await response.json();
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' }
  });
}
