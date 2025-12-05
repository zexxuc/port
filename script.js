const apiUrl = 'https://itunes.apple.com/search';

        document.getElementById('searchButton').addEventListener('click', function() {
            const query = document.getElementById('searchInput').value;
            if (query) {
                searchMusic(query);
            }
        });

        async function searchMusic(query) {
            // Подготовим параметры запроса
            const params = new URLSearchParams({
                term: query,         // Поисковая фраза
                media: 'music',      // Только музыка
                limit: 10,           // Ограничиваем количество результатов (например, 10)
                country: 'us',       // Указываем страну (можно поменять на свой регион)
                lang: 'ru_ru'        // Указываем язык (по умолчанию английский, но можно установить русский)
            });

            try {
                const response = await fetch(`${apiUrl}?${params}`);
                const data = await response.json();

                if (data.results && data.results.length > 0) {
                    displayResults(data.results);
                } else {
                    alert('Ничего не найдено');
                }
            } catch (error) {
                console.error('Ошибка при запросе:', error);
                alert('Произошла ошибка при загрузке данных.');
            }
        }

        function displayResults(results) {
            const resultsContainer = document.getElementById('results');
            resultsContainer.innerHTML = ''; // Очистить контейнер

            results.forEach(result => {
                const div = document.createElement('div');
                div.classList.add('result-item');
                
                div.innerHTML = `
                    <img src="${result.artworkUrl100}" alt="${result.collectionName}">
                    <h3>${result.collectionName}</h3>
                    <p>${result.artistName}</p>
                `;
                
                div.addEventListener('click', () => playMusic(result.previewUrl));
                
                resultsContainer.appendChild(div);
            });
        }

        function playMusic(url) {
            const audioPlayer = document.getElementById('audioPlayer');
            const audioSource = document.getElementById('audioSource');
            audioSource.src = url;
            audioPlayer.load(); // Перезагрузить источник и начать воспроизведение
            audioPlayer.play();
        }