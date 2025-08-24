//importando bibliotecas e frameworks
const express = require('express')
const path = require('path')
//trabalhar com arquivos da maneira que desejar.
//criar,ler,excluir, renomear e etc...
const fs = require('fs')

//criando servidor
const server = express()
//armazenando a porta que será utilizada em uma variável
const porta = 3000

// fazendo com que a aplicação reconheça os arquivos da página web
//HTML, CSS e Js sejam enviados para o navegador ao acessar
//ao solicitar requisição para o servidor
server.use(express.static(path.join(__dirname, 'public')))

//Criando a rota para consumir a nossa API
server.get('/api/livros', (req,res) => {
    //como eu quero consumir a api criada, preciso ler o arquivo da api
    //ler todas as informações que contém no arquivo da api
    //preciso chegar até esse arquivo e ler ele como texto.
    fs.readFile(path.join(__dirname, 'api', 'livros.json'), 'utf-8', (error, data) =>{
        //caso a leitura desse arquivo aconteça algum erro
        if(error){
            //exibir qual é esse erro
            console.error('Erro ao ler o arquivo de livros:', error)
            res.status(500).send('erro no servidor')
            return
        }else{
            //caso não aconteça nenhum erro, enviar o arquivo no formato json
            //para o cliente
            res.json(JSON.parse(data))
        }
    })
})

//criando uma rota para a página de contato
//quando o cliente acessar a página, deverá aparecer o conteudo dessa página
server.get('/contato.html', (req,res) =>{
    res.sendFile(path.join(__dirname, 'public', 'contato.html'))
})

//criando uma rota para a página de suporte
//quando o cliente acessar a página, deverá aparecer o conteudo dessa página
server.get('/suporte.html', (req,res) =>{
    res.sendFile(path.join(__dirname, 'public', 'suporte.html'))
})

//Escutar o servidor, na porta que estamos utilizamos
server.listen(porta, () => {
    console.log(`O servidor está rodando na porta ${porta}`)
})