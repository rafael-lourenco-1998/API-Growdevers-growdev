
import {randomUUID} from "crypto";
// usa biblioteca do node.js para gerar IDs únicos, chamando a função 'randomUUID()' no id.

export const growdevers = [
    {
        id: randomUUID(),
        nome: "Rafael L.",
        email: "rafael.l@example.com",
        idade: 28,
        matriculado: true
    },
       {
        id: randomUUID(),
        nome: "Rosmari L.",
        email: "rosmari.l@example.com",
        idade: 27,
        matriculado: false
    },
       {
        id: randomUUID(),
        nome: "Amaya L.",
        email: "amaya.l@example.com",
        idade: 1,
        matriculado: true
    },
];