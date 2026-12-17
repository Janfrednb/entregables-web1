

const inventarioLibros = [{
    titulo: "El Monje que vendio su ferrari",
    autor: "Robin Sharma",
    disponible: true,
},
{
    titulo: "Como mandar a la mierda de forma educada",
    autor: "Alba Cardalda",
    disponible: false,  
},
{
    titulo: "Deja de ser tú",
    autor: "Joe Dispenza",
    disponible: true,
}];

inventarioLibros.push({
    titulo: "El lider que no tenia cargo",
    autor: "Robin Sharma",
    disponible: true});

const librosDisponibles = inventarioLibros.filter(libro => libro.disponible);

const {titulo,autor} = librosDisponibles[0];

console.log(`📚 La recomendación de la semana por nuestro club de lectura es: "${titulo}" de "${autor}"`);

console.log(librosDisponibles);