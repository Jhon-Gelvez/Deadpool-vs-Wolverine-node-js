const readline = require("readline");

// rl.question recibe como parametros la pregunta y una funcion callback

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const preguntarAgregarPadres = (nuevaPersona) => {
    rl.question("Desea agregar padres? (si/no) ", (respuesta) => {
        if (respuesta === "no") {
            return preguntarAgregarPareja(nuevaPersona);
        } else if (respuesta === "si") {
            if (nuevaPersona.padres.length >= 2) {
                console.log("La persona ya tiene 2 padres.");
                return preguntarAgregarPadres(nuevaPersona);
            }
            rl.question("Ingrese el DNI del padre ", (dniPadre) => {
                const padre = casaDelDragon.find(
                    (persona) => persona.DNI === dniPadre.trim()
                );
                if (padre) {
                    nuevaPersona.padres.push(padre);
                    console.log(`Padre agregado: ${padre.nombre}`);
                    return preguntarAgregarPadres(nuevaPersona);
                } else {
                    console.log(`Persona con DNI ${dniPadre} no encontrada`);
                    rl.question("Desea crearlo (si/no)? ", (respuesta) => {
                        if (respuesta === "si") {
                            agregarPersonaNoEncontrada((nuevoPadre) => {
                                nuevaPersona.padres.push(nuevoPadre);
                                console.log(
                                    `Padre agregado: ${nuevoPadre.nombre}`
                                );
                                return preguntarAgregarPadres(nuevaPersona);
                            });
                        } else {
                            console.log(`No se agregara un padre`);
                            return preguntarAgregarPareja(nuevaPersona);
                        }
                    });
                }
            });
        }
        return preguntarAgregarPadres(nuevaPersona);
    });
};

const preguntarAgregarPareja = (nuevaPersona) => {
    rl.question("Desea agregar pareja? (si/no) ", (respuesta) => {
        if (respuesta === "no") {
            return preguntarAgregarHijos(nuevaPersona);
        } else if (respuesta === "si") {
            rl.question("Ingrese el DNI de la pareja ", (dniPareja) => {
                const pareja = casaDelDragon.find(
                    (persona) => persona.DNI === dniPareja.trim()
                );
                if (pareja) {
                    if (pareja.pareja !== null) {
                        console.log(
                            `La persona ${pareja.nombre} ya tiene pareja.`
                        );
                        return preguntarAgregarPareja(nuevaPersona);
                    }
                    if (nuevaPersona.pareja !== null) {
                        console.log(
                            `La persona ${nuevaPersona.nombre} ya tiene pareja.`
                        );
                        return preguntarAgregarPareja(nuevaPersona);
                    }
                    nuevaPersona.pareja = pareja;
                    pareja.pareja = nuevaPersona;
                    console.log(`Pareja agregada: ${pareja.nombre}`);
                    return preguntarAgregarPareja(nuevaPersona);
                } else {
                    console.log(`Persona con DNI ${dniPareja} no encontrada`);
                    rl.question("Desea crearlo (si/no)? ", (respuesta) => {
                        if (respuesta === "si") {
                            agregarPersonaNoEncontrada((nuevaPareja) => {
                                nuevaPersona.pareja = nuevaPareja;
                                nuevaPareja.pareja = nuevaPersona;
                                console.log(
                                    `Pareja agregada: ${nuevaPareja.nombre}`
                                );
                                return preguntarAgregarPareja(nuevaPersona);
                            });
                        } else {
                            console.log(`No se agregara una pareja.`);
                            preguntarAgregarHijos(nuevaPersona);
                        }
                    });
                }
            });
        }
        return preguntarAgregarPareja(nuevaPersona);
    });
};

const preguntarAgregarHijos = (nuevaPersona) => {
    rl.question("Desea agregar hijos? (si/no) ", (respuesta) => {
        if (respuesta === "no") {
            return main();
        } else if (respuesta === "si") {
            rl.question("Ingrese el DNI del hijo ", (dniHijo) => {
                const hijo = casaDelDragon.find(
                    (persona) => persona.DNI === dniHijo.trim()
                );
                if (hijo) {
                    nuevaPersona.hijos.push(hijo);
                    nuevaPersona.pareja.hijos.push(hijo); // Agrega el hijo a la pareja también
                    console.log(`Hijo agregado: ${hijo.nombre}`);
                    return preguntarAgregarHijos(nuevaPersona);
                } else {
                    console.log(`Persona con DNI ${dniHijo} no encontrada`);
                    rl.question("Desea crearlo (si/no)? ", (respuesta) => {
                        if (respuesta === "si") {
                            agregarPersonaNoEncontrada((nuevoHijo) => {
                                nuevaPersona.hijos.push(nuevoHijo);
                                if (nuevaPersona.pareja) {
                                    nuevaPersona.pareja.hijos.push(nuevoHijo);
                                }
                                console.log(`Hijo agregado: ${nuevoHijo.nombre}
                                    \n a ${nuevaPersona.nombre} y ${
                                    nuevaPersona.pareja
                                        ? nuevaPersona.pareja.nombre
                                        : "-"
                                }`);
                                preguntarAgregarHijos(nuevaPersona);
                            });
                        } else {
                            console.log(`No se agregara un hijo.`);
                            main();
                        }
                    });
                }
            });
        }
    });
};

// problema despues se anadir hijos

const eliminarParejaOHijo = (nuevaPersona) => {
    rl.question(
        "1: Para eliminar pareja \n2: Para eliminar hijo",
        (respuesta) => {
            if (respuesta === "1") {
                rl.question(
                    "Ingrese el DNI de la pareja a eliminar ",
                    (dniPareja) => {
                        const pareja = casaDelDragon.find(
                            (persona) => persona.DNI === dniPareja.trim()
                        );
                        if (pareja) {
                            if (pareja.pareja !== null) {
                                pareja.pareja.pareja = null; // Elimina la pareja de la otra persona
                                pareja.pareja = null; // Elimina la pareja actual
                                console.log(
                                    `Pareja eliminada: ${pareja.nombre}`
                                );
                            } else {
                                console.log(
                                    `La persona ${pareja.nombre} no tiene pareja.`
                                );
                            }
                        } else {
                            console.log(
                                `Persona con DNI ${dniPareja} no encontrada`
                            );
                        }
                    }
                );
            } else if (respuesta === "2") {
                rl.question(
                    "Ingrese el DNI del hijo a eliminar ",
                    (dniHijo) => {
                        const hijo = casaDelDragon.find(
                            (persona) => persona.DNI === dniHijo.trim()
                        );
                        if (hijo) {
                            const index = hijo.padres.indexOf(hijo);
                            if (index !== -1) {
                                hijo.padres.splice(index, 1); // Elimina al hijo de la lista de padres
                                console.log(`Hijo eliminado: ${hijo.nombre}`);
                            } else {
                                console.log(
                                    `La persona ${hijo.nombre} no es un hijo.`
                                );
                            }
                        } else {
                            console.log(
                                `Persona con DNI ${dniHijo} no encontrada`
                            );
                        }
                    }
                );
            }
        }
    );
};

class Persona {
    constructor(DNI, nombre, padres = [], pareja = null, hijos = []) {
        this.DNI = DNI;
        this.nombre = nombre;
        this.padres = padres; // Array de objetos (cada padre puede tener sus propiedades)
        this.pareja = pareja; // Puede ser `null` o un objeto de tipo `Persona`
        this.hijos = hijos; // Array de objetos (cada hijo puede tener sus propiedades)
    }
}

let casaDelDragon = [];

function imprimirCasaDelDragon() {
    if (casaDelDragon.length === 0) {
        console.log("No hay personas en la casa.");
        return;
    }
    casaDelDragon.forEach((persona, idx) => {
        console.log(`--- Persona #${idx + 1} ---`);
        console.log(`DNI: ${persona.DNI}`);
        console.log(`Nombre: ${persona.nombre}`);
        console.log(
            `Padres: ${
                persona.padres.map((p) => p.nombre).join(", ") || "Ninguno"
            }`
        );
        console.log(
            `Pareja: ${persona.pareja ? persona.pareja.nombre : "Ninguna"}`
        );
        console.log(
            `Hijos: ${
                persona.hijos.map((h) => h.nombre).join(", ") || "Ninguno"
            }`
        );
        console.log("-------------------------");
    });
}

const agregarPersonaNoEncontrada = (callback) => {
    rl.question("Ingrese: \nIdentificador único y nombre ", (answer) => {
        const [DNI, nombre] = answer.split(",");
        const nuevaPersona = new Persona(DNI.trim(), nombre.trim());
        casaDelDragon.push(nuevaPersona);
        console.log(
            `Persona agregada: ${nuevaPersona.nombre} \n${nuevaPersona.DNI} \n`
        );
        if (callback) callback(nuevaPersona); // <-- pasa la nueva persona al callback
    });
};

const agregarPersona = () => {
    rl.question("Ingrese: \nIdentificador unico y nombre ", (answer) => {
        const [DNI, nombre] = answer.split(",");
        const nuevaPersona = new Persona(DNI.trim(), nombre.trim());
        casaDelDragon.push(nuevaPersona);
        preguntarAgregarPadres(nuevaPersona);
        preguntarAgregarPareja(nuevaPersona);
        preguntarAgregarHijos(nuevaPersona);
        console.log(`Persona agregada: ${nuevaPersona.nombre} \n
                    ${nuevaPersona.DNI} \n
                    Padres: ${
                        nuevaPersona.padres.map((p) => p.nombre).join(", ") ||
                        "Ninguno"
                    } \n
                    Pareja: ${
                        nuevaPersona.pareja
                            ? nuevaPersona.pareja.nombre
                            : "Ninguna"
                    } \n
                    Hijos: ${
                        nuevaPersona.hijos.map((h) => h.nombre).join(", ") ||
                        "Ninguno"
                    } \n
                    `);

        rl.question("Desea eliminar pareja o hijo? (si/no)", (respuesta) => {
            if (respuesta === "si") {
                eliminarParejaOHijo(nuevaPersona);
            } else {
                console.log("No se eliminara nada.");
            }
        });
    });
};

const eliminarPersona = () => {
    rl.question("Ingrese el DNI de la persona a eliminar ", (answer) => {
        let indice = casaDelDragon.indexOf(answer);
        if (indice !== -1) {
            casaDelDragon.splice(indice, 1);
            console.log(`Se elimino: ${casaDelDragon[indice].nombre}`);
        } else {
            console.log("Persona no encontrada");
        }
    });
};

const main = () => {
    rl.question(
        "1: Para anadir una persona \n2: Para eliminar una persona \n3: Para imprimir la casa del dragon \n",
        (answer) => {
            switch (answer) {
                case "1":
                    agregarPersona();
                    break;
                case "2":
                    eliminarPersona();
                    break;
                case "3":
                    imprimirCasaDelDragon();
                    break;
                default:
                    console.log("Opcion no valida, intente de nuevo.");
                    main(); // Vuelve a preguntar
                    break;
            }
        }
    );
};

main();
