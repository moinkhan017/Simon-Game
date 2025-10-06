 function addImages() {
                const gallery = document.getElementById('gallery');
                for (let i = 0; i < 6; i++) {
                    const img = document.createElement('img');
                    img.src = `https://picsum.photos/150/150?random=${Math.floor(Math.random() * 1000) + 7}`;
                    img.alt = `Random Image ${gallery.children.length + 1}`;
                    gallery.appendChild(img);
                }
            }