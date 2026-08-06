
// REQUEST -> MIDDLEWARE -> ROTA API -> RESPONSE.


export const logMiddlewere = (req, res, next) => {
    console.log("Hello Middlewere!");
    next();
    // o middlewere vai ser um log de Hello, que vai executar antes de qualquer rota que for definida.
};

export const validadeMiddlewere = (req, res, next) => {
    try {
        const body = req.body; // para receber as informações passadas no 'body' pelo cliente.

        if (!body.nome) {
            return res.status(400).send({
                ok: false,
                mensagem: "o campo 'nome' não foi preenchido devidamente!"
            });
        };

        if (!body.email) {
            return res.status(400).send({
                ok: false,
                mensagem: "o campo 'email' não foi preenchido devidamente!"
            });
        };

        if (!body.idade) {
            return res.status(400).send({
                ok: false,
                mensagem: "o campo 'idade' não foi preenchido devidamente!"
            });
        };  // para cada campo do body, é feito uma verificação se o mesmo foi preenchido, caso não tenha sido, 
        // retorna imediatamente um erro 400 com a mensagem padrão.

        next();

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };
    // try/catch é usado para tratar erros, caso aconteçam.
    // Aqui é feita a validação dos campos do 'body' do cliente, tirando de dentro da rota, para que ela se preocupe apenas com a lógica da rota.
};

export const logBodyMiddlewere = (req, res, next) => {
    console.log(req.body);
    next();
    // para mostrar no terminal os dados do 'body' passsados pelo cliente.
};


import { growdevers } from "./dados.js"; // importa a lista de growdevers do arquivo "dados.js" para usar aqui.

export const autenticateMiddlewere = (req, res, next) => {
    try {
        const { id } = req.params; // cria uma const que recebe dados do parâmetro (ID) passado pelo cliente.

        const growdever = growdevers.find(item => item.id === id);
        // salva na variável 'growdever' o item(objeto) da lista growdevers que tem o 'id' igual ao fornecido na rota pelo cliente.

        if(!growdever) {
            return next();
            // se não tiver growdever na lista, avança para a próxima função, que é a rota, e ela  vai retornar o erro.
        };

        if (!growdever.matriculado) {
            return res.status(400).send({
                ok: false,
                mensagem: "Growdever não matriculado, não pode realizar alteraçãoes no cadastro!"
            });
        };
        // verifica se o growdever está matriculado ou não, caso não esteja, proíbe a ação e retona o erro com mensagem padrão.

        next();

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };
};