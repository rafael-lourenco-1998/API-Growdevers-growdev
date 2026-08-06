
import express from "express";
// importando o 'express' para o código.
import * as dotenv from "dotenv";
dotenv.config();
// importando o 'dotenv' para o código.
import { growdevers } from "./dados.js";
// importando a lista do arquivos "dados.js"
import { randomUUID } from "crypto";
// usa biblioteca do node.js para gerar IDs únicos, chamando a função 'randomUUID()' no id.
import { logMiddlewere , validadeMiddlewere, logBodyMiddlewere, autenticateMiddlewere } from "./middlewere.js";
// importa as funções do arquivo "middlewere.js" para usar aqui.
import cors from "cors";
// importa a biblioteca 'cors' para permitir ou bloquear o acesso a API com base na sua origem, ou seja, de onde a requisição está vindo.


const app = express();
// criando o servidor(API) chamdo app.



// O USE() DEFINE APLICAÇÕES GLOBAIS PARA A API.
app.use(express.json());
// definindo que os dados de entrada na API serão em JSON.
app.use(logMiddlewere);
//  definindo que o 'middlewere' criado vai ser usado em todas as rotas.
app.use(cors());
// definindo que a API vai aceitar requisições de qualquer origem, ou seja, de qualquer site, aplicativo, etc.



// CRIAR ROTAS AQUI.

//Métoda GET - http://localhost:3333/growdevers
//Query Params (/growdevers?idade=27)
app.get("/growdevers", (req, res) => {
    try {
        const { idade, nome, email, email_includes } = req.query;
        // cria uma const que recebe dados do 'Query Params' (Idade, Nome, Email, Email_includes) passado pelo cliente.

        let dados = growdevers;
        // adicionando a lista de growdevers a variável 'dados'.

        if (idade) {
            dados = dados.filter(item => item.idade >= Number(idade));
            // Se tiver um 'query params' de idade na requisição, então é feito um filtro nessa lista, 
            // com a idade sendo do tipo número IGUAL ao 'query params' fornecido, e altera o valor da lista da variável 'dados'.
        };
        if (nome) {
            dados = dados.filter(item => item.nome.includes(nome));
            // Se tiver um 'query params' de nome na requisição, então é feito um filtro nessa lista,
            // para mostrar todos os itens que contenham o 'query params' fornecido pelo cliente.
        };
        if (email) {
            dados = dados.filter(item => item.email === email);
            // se tiver um 'query params' de email, então faz um filtro na lista e trás só os itens que é iguais ao 'query params'. 
        };
        if (email_includes) {
            dados = dados.filter(item => item.email.includes(email_includes));
            // se tiver um 'query params' de email_includes, então faz um filtro na lista e trás só os itens que contenham esse mesmo 'query params'.
        };

        res.status(200).send({
            ok: true,
            menssagem: "Lista de Growdevers listada com sucesso!",
            dados
            // 'dados' mostra o valor contido nela, como se fosse (dados : dados).
        });
        // 'status(200)' é o status da requisição, 200 porque foi bem sucedida.
        // '.send' contém uma resposta padrão a ser usada
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        }); // 'error.toString()' mostra o erro que ocorreu, caso aconteça algum erro.
    };
}); // try/catch é usado para tratar erros, caso aconteçam.


// Método GET ID - http://localhost:3333/growdevers/:id
app.get("/growdevers/:id", (req, res) => {
    try {
        //1-ENTRADA.
        const { id } = req.params; // cria uma const 'ID' que recebe dados do parâmetro ID passado pelo cliente.

        //2-PROCESSAMENTO.
        const growdever = growdevers.find((item) => item.id === id);
        // brusca na lista 'growdevers' um 'item' com o id igual(===) ao ID passado pelo cliente, e armazena na variável 'growdever'. 
        if (!growdever) {
            return res.status(404).send({
                ok: false,
                mensagem: "Growdever não encontrado!"
            }); //'return' para retornar imediatamente o erro, caso não encontre o ID fornecido, com a mensagem no erro 404.
        };

        //3-SAÍDA/RESPOSTA PARA O CLIENTE.
        res.status(200).send({
            ok: true,
            mensagem: "Growdever encontrado com sucesso!",
            dados: growdever
        });
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };// try/catch é usado para tratar erros, caso aconteçam.
});


//Método POST - http://localhost:3333/growdevers
app.post("/growdevers", [validadeMiddlewere, logBodyMiddlewere], (req, res) => {
    try {
        // 1-ENTRADA DE DADOS.
        const body = req.body; // recebe os dados enviados pelo cliente no Body.

        const novoGrowdever = { // armazenando os dados enviados, em uma variável do tipo objeto.
            id: randomUUID(),
            nome: body.nome,
            email: body.email,
            idade: body.idade,
            matriculado: body.matriculado
        };

        //2-PROCESSAMENTO.
        growdevers.push(novoGrowdever);// adicionando os dados de entrada, ao final(push) da lista de growdevers.

        // 3-SAÍDA / RESPOSTA PARA O USUÁRIO.
        res.status(201).send({
            ok: true,
            mensagem: "Growdever criado com sucesso!",
            dados: novoGrowdever
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };// try/catch é usado para tratar erros, caso aconteçam.
});


// Método PUT - http://localhost:3333/growdevers/:id
app.put("/growdevers/:id", [validadeMiddlewere, logBodyMiddlewere, autenticateMiddlewere], (req, res) => {
    try {
        //1 ENTRADA
        const { id } = req.params; // cria uma const que recebe dados do parâmetro (ID) passado pelo cliente.
        const { nome, email, idade, matriculado } = req.body; // cria uma const que recebe dados dos parâmetros (nome, email, idade, matriculado) passado pelo cliente.

        //2 PROCESSAMENTO
        const growdever = growdevers.find(item => item.id === id);
        // salva na variável 'growdever' o item(objeto) da lista growdevers que tem o 'id' igual ao fornecido na rota pelo cliente.
        if (!growdever) {
            return res.status(404).send({
                ok: false,
                mensagem: "Growdever não encontrado!"
            });
            // se não encontradar o item, retorna imediatamente a menssagem padrão no erro (404).
        };

        growdever.nome = nome;
        growdever.email = email;
        growdever.idade = idade;
        growdever.matriculado = matriculado;
        // adiciona os valores passados pelo 'body', a cada '.item' dentro do objeto salvo em growdever.

        //3 SAÍDA/RETORNO
        res.status(200).send({
            ok: true,
            mensagem: "Growdever atualizado com sucesso!",
            dados: growdever
        });
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };// try/catch é usado para tratar erros, caso aconteçam.
});


// Método PATCH - http://localhost:3333/growdevers/:id
app.patch("/growdevers/:id", (req, res) => {
    try {
        //1 ENTRADA
        const { id } = req.params; // cria uma const que recebe dados do parâmetro (ID) passado pelo cliente.

        //2 PROCESSAMENTO
        const growdever = growdevers.find(item => item.id === id);
        // salva na variável 'growdever' o item(objeto) da lista growdevers que tem o 'id' igual ao fornecido na rota pelo cliente.
        if (!growdever) {
            return res.status(404).send({
                ok: false,
                mensagem: "Growdever não encontrado!"
            });
            // se não encontradar o item, retorna imediatamente a menssagem padrão no erro (404).
        };

        growdever.matriculado = !growdever.matriculado;
        // aqui o (!) inverte o valor dentro da variável 'growdever' do item matriculado. 

        //3 SAÍDA/RETORNO
        res.status(200).send({
            ok: true,
            mensagem: "Growdever (matricula) atualizado com sucesso!",
            dados: growdever
        });
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };// try/catch é usado para tratar erros, caso aconteçam.
});


// Método DELETE - http://localhost:3333/growdevers/:id
app.delete("/growdevers/:id", (req, res) => {
    try {
        //1 ENTRADA
        const { id } = req.params; // cria uma const que recebe dados do parâmetro (ID) passado pelo cliente.

        //2 PROCESSAMENTO
        const growdeverIndex = growdevers.findIndex(item => item.id === id);
        // salva na variável 'growdever' o item(objeto) da lista growdevers que tem o 'id' igual ao fornecido na rota pelo cliente.
        if (growdeverIndex < 0) {
            return res.status(404).send({
                ok: false,
                mensagem: "Growdever não encontrado!"
            });
        };

        growdevers.splice(growdeverIndex, 1);

        //3 SAÍDA/RETORNO
        res.status(200).send({
            ok: true,
            mensagem: "Growdever excluído com sucesso!",
            dados: growdevers
        });
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };// try/catch é usado para tratar erros, caso aconteçam.
});


const porta = process.env.PORT;
// para acessar os valores usando na variável declarada no '.env'.

app.listen(porta, () => {
    console.log(`O servidor está executando na ${porta}!`);
});
// para determina a porta que deve ser usada pela API, e um console.log dizendo qual porta está sendo usada.
