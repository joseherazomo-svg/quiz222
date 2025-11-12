const API_URL = 'https://api.jikan.moe/v4/top/anime?type=ona';
const select = document.getElementById('animeSelect');
const tableBody = document.querySelector('#animeTable tbody');
let animes = [];

fetch(API_URL)
  .then(response => response.json())
  .then(data => {
    animes = data.data;
    llenarSelect(animes);
    mostrarTabla(animes);
  })
  .catch(error => console.error('Error al obtener datos:', error));

function llenarSelect(lista) {
  lista.forEach(anime => {
    const option = document.createElement('option');
    option.value = anime.title;
    option.textContent = anime.title;
    select.appendChild(option);
  });
}

function mostrarTabla(lista) {
  tableBody.innerHTML = '';
  lista.forEach(anime => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${anime.title_english || anime.title}</td>
      <td>${anime.title_japanese || '-'}</td>
      <td><img src="${anime.images.jpg.image_url}" alt="${anime.title}"></td>
      <td>${anime.episodes || 'Desconocido'}</td>
      <td>${anime.duration || '-'}</td>
    `;

    tableBody.appendChild(row);
  });
}

select.addEventListener('change', () => {
  const valor = select.value;
  if (valor === 'all') {
    mostrarTabla(animes);
  } else {
    const filtrado = animes.filter(a => a.title === valor);
    mostrarTabla(filtrado);
  }
});
