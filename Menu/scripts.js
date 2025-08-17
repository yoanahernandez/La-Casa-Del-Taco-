// Precios según sección y producto
const precios = {
    tacos: {
        "Arrachera": "$38",
        "Suadero": "$38",
        "Pechuga Asada": "$30",
        "Bistec": "$25",
        "Longaniza": "$25",
        "Carne Enchilada": "$25",
        "Chorizo Argentino": "$25",
        "Chistorra": "$25",
        "Chuleta": "$25",
        "Campechano": "$25",
        "Tripa": "$38"
    },
    tortas: {
        "Milaneza": "$90",
        "Pechuga Empanizada": "$90",
        "Chorizo Argentino": "$75",
        "Pechuga Asada": "$75",
        "Campechana": "$75",
        "Enchilada": "$75",
        "Chuleta": "$75",
        "Bistec": "$75",
        "Pierna": "$70",
        "Salchicha": "$70",
        "Jamón": "$70",
        "Combinada": "$70",
        "Huevo c/ Salchicha": "$70",
        "Huevo c/ Chorizo": "$70",
        "Huevo c/ Pierna": "$70",
        "Huevo c/ Jamón": "$70"
    },
    quesadillas: {
        "Arrachera": "$45",
        "Suadero": "$45",
        "Pechuga Asada": "$45",
        "Bistec": "$40",
        "Longaniza": "$40",
        "Carne Enchilada": "$40",
        "Chorizo Argentino": "$40",
        "Chistorra": "$40",
        "Campechana": "$40",
        "Jamón": "$40",
        "Queso": "$40"
    },
    "algo más": {
        "Cuernito Preparado": "$30",
        "Sincronizada": "$40",
        "Jamón": "$28",
        "Pechuga": "$30",
        "Huevo": "$28",
        "Sopa Maruchan": "$28",
        "Coctel De Fruta": "$45",
        "Pan Dulce": "$15",
        "Chilaquiles": "$45",
        "Burritos": "$70"
    },
    bebidas: {
        "Fresa": "$35",
        "Platano": "$35",
        "Chocolate": "$35",
        "Avena": "$35",
        "Jugo De Naranja": "$35",
        "Café De Olla/Agua P/N": "$15",
        "Café C/Leche o Crema": "$18",
        "Coca 600ml": "$27",
        "Coca de Vidrio": "$25",
        "Pepsi": "$25",
        "Seven": "$25",
        "Boing": "$25",
        "Arizona": "$25",
        "Tehuacan": "$25",
        "Agua de Sabor": "$25",
        "Agua Natural": "$20",
        "Coca 3L": "$55",
        "Coca 2L": "$45",
        "Jarrito 2L": "$35"
    }
};

// Agrega data-product y data-section automáticamente a cada li
document.querySelectorAll('.menu-section').forEach(section => {
    const sectionId = section.id;

    section.querySelectorAll('li').forEach(li => {
        const nombreProducto = li.textContent.trim();
        li.setAttribute('data-product', nombreProducto);
        li.setAttribute('data-section', sectionId);
    });
});

// Manejo de clic en nav para mostrar sección activa
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');

        document.querySelectorAll('.menu-section').forEach(section => {
            section.classList.add('hidden');
        });

        document.getElementById(sectionId).classList.remove('hidden');
    });
});

// Al hacer clic en un producto, mostrar precio según su sección
document.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', () => {
        const nombre = item.getAttribute('data-product');
        const seccion = item.getAttribute('data-section');

        const precio = precios[seccion]?.[nombre];

        if (precio && !item.textContent.includes('$')) {
            item.textContent += ` - ${precio}`;
        }
    });
});
