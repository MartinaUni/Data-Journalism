document.getElementById('scrollButton').addEventListener('click', function() {
    document.getElementById('home-text').scrollIntoView({ behavior: 'smooth' });
});




document.getElementById('scrollButton').addEventListener('click', function() {
    document.getElementById('home-text').scrollIntoView({ behavior: 'smooth' });
});


// Funzione per creare la griglia di immagini
function createImageGrid(gridSelector, images) {
    const gridContainer = document.querySelector(gridSelector);
    if (!gridContainer) {
        return;  // Se l'elemento non esiste, esci dalla funzione.
    }

    images.forEach((imageSrc, index) => {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = `Image ${index + 1}`;
        gridContainer.appendChild(img);
    });
}

// Inizializza la griglia di immagini per la prima pagina
if (document.querySelector('.img-grid-1')) {
    const imagesPage1 = [

        '1bis.jpg', // URL per le immagini di esempio
        '2bis.jpg',
        '3bis.png',
        '4bis.jpg',
        '11.png',
        '5bis.png',
        '6bis.jfif',
        '7bis.jpg',
        '8bis.png'
    ];
    createImageGrid('.img-grid-1', imagesPage1);
}

// Inizializza la griglia di immagini per la seconda pagina
if (document.querySelector('.img-grid-2')) {
    const imagesPage2 = [
        '1.png', // URL per le immagini di esempio
        '13.png',
        '2.png',
        '14.png',
        '10.png',
        '15.png',
        '4.png',
        '16.png',
        '5.png'
    ];
    createImageGrid('.img-grid-2', imagesPage2);
}


// Array di immagini
/*const images = [
            '1.png', // URL per le immagini di esempio
            '13.png',
            '2.png',
            '14.png',
            '10.png',
            '15.png',
            '4.png',
            '16.png',
            '5.png'
        ];

        // Funzione per creare la griglia di immagini
        function createImageGrid() {
            const gridContainer = document.querySelector('.img-grid');
            if (!gridContainer) {
                return;  // Se l'elemento non esiste, esci dalla funzione.
            }
        
            images.forEach((imageSrc, index) => {
                const img = document.createElement('img');
                img.src = imageSrc;
                img.alt = `Image ${index + 1}`;
                gridContainer.appendChild(img);
            });
        }

        // Inizializza la griglia di immagini
        createImageGrid();*/

        // Oggetto per memorizzare l'indice corrente di ogni galleria
    const galleryState = {};

    // Funzione per mostrare un'immagine specifica in una galleria specifica
    function showImage(galleryId, index) {
        const gallery = document.getElementById(galleryId);
        const images = gallery.querySelectorAll('.slider-image');
        images.forEach((img, i) => {
            img.classList.toggle('active', i === index);
        });
        galleryState[galleryId] = index; // Aggiorna lo stato della galleria
    }

    // Funzione per mostrare l'immagine precedente
    function prevImage(galleryId) {
        const images = document.getElementById(galleryId).querySelectorAll('.slider-image');
        const currentImageIndex = galleryState[galleryId] || 0;
        const newIndex = (currentImageIndex > 0) ? currentImageIndex - 1 : images.length - 1;
        showImage(galleryId, newIndex);
    }

    // Funzione per mostrare l'immagine successiva
    function nextImage(galleryId) {
        const images = document.getElementById(galleryId).querySelectorAll('.slider-image');
        const currentImageIndex = galleryState[galleryId] || 0;
        const newIndex = (currentImageIndex < images.length - 1) ? currentImageIndex + 1 : 0;
        showImage(galleryId, newIndex);
    }

    // Inizializza ogni galleria allo stato iniziale
    document.querySelectorAll('.slider-container').forEach(gallery => {
        const galleryId = gallery.id;
        galleryState[galleryId] = 0; // Imposta l'indice iniziale a 0 per ogni galleria
    });

    


    function selectOption(option) {
        event.preventDefault();
       document.getElementById('nascondi').addEventListener('click', function() {
           document.getElementById("Option 1").style.display="none";
           document.getElementById("Option 2").style.display="none";
           document.getElementById("Option 3").style.display="none";
       });
         //document.getElementById('selectedOption').innerText = option;
         //var cerca=document.getElementById('selectedOption').value;
         if(option=="Option 1"){
           document.getElementById(option).style.display="block";
           document.getElementById("Option 2").style.display="none";
           document.getElementById("Option 3").style.display="none";
         }
         else if(option=="Option 2"){
           document.getElementById(option).style.display="block";
           document.getElementById("Option 1").style.display="none";
           document.getElementById("Option 3").style.display="none";
         }else if(option=="Option 3"){
           document.getElementById(option).style.display="block";
           document.getElementById("Option 1").style.display="none";
           document.getElementById("Option 2").style.display="none";
         }
         
       }

