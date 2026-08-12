let alunos = []
let idjs = 1
let ideditado=null
const nome = document.getElementById('nome')
const idade = document.getElementById('idade')
const formulario = document.getElementById('formulario')
const quantidade = document.getElementById('quantidade_alunos')
const alertas = document.getElementById('alertas')















function renderizartabela() {
    const tbody = document.querySelector('table tbody')
    tbody.innerHTML = '' 

    alunos.forEach(function(aluno) {
        const tr = document.createElement('tr')
        const tdid = document.createElement('td')
        const tdnome = document.createElement('td')
        const tdidade = document.createElement('td')
        const tdacoes = document.createElement('td')
        const botaoexcluir=document.createElement('button')  
        const botaoeditar=document.createElement('button')

        tdid.innerText = aluno.id     
        tdnome.innerText = aluno.nome
        tdidade.innerText = aluno.idade  
        botaoexcluir.innerText='Excluir'
        tdacoes.appendChild(botaoexcluir)   
        botaoexcluir.setAttribute('data-id',aluno.id)
       botaoexcluir.addEventListener('click',function(){
        const idpraexcluir=this.getAttribute('data-id')
        const posicao=alunos.findIndex(function(a){
            return a.id == idpraexcluir
        })
        alunos.splice(posicao,1)
        renderizartabela()
        




        quantidade.innerText='Total de aluno: ' + alunos.length
    })

        botaoeditar.innerText='Editar'
        botaoeditar.setAttribute('data-id',aluno.id)
        botaoeditar.addEventListener('click',function(){
            const idpraeditar=this.getAttribute('data-id')
          
            const posicaoid=alunos.find(function(a){
                return a.id ==idpraeditar
            })  
            ideditado=posicaoid.id
            nome.value=posicaoid.nome
            idade.value=posicaoid.idade
            document.getElementById('cadastrar').innerText='salvar'
           
        })
        tdacoes.appendChild(botaoeditar)
        
        tr.appendChild(tdid)
        tr.appendChild(tdnome)
        tr.appendChild(tdidade)
        tr.appendChild(tdacoes)

        tbody.appendChild(tr)
    })
}

formulario.addEventListener('submit', function(event) {
    event.preventDefault()
    alertas.innerText = ''
    
    if(!validacaodoscampos()){
        return
    }
    const idadeconvertida = parseInt(idade.value)
    if(ideditado!==null){
        const posicao=alunos.findIndex(function(a){
            return a.id== ideditado
        })
        alunos[posicao].nome=nome.value
        alunos[posicao].idade=idadeconvertida
        ideditado=null
        document.getElementById('cadastrar').innerText='Cadastrar'
    }else{
    const alunoobjeto = {
        id: idjs,
        nome: nome.value,
        idade: idadeconvertida
    }
    
    alunos.push(alunoobjeto)  
     idjs++
}    
    renderizartabela()           
    
    nome.value = ''
    idade.value = ''
     
 
    quantidade.innerText = 'Total de alunos: ' + alunos.length
}) 


function validacaodoscampos(){
    if (nome.value === '' || idade.value === '') {
        alertas.innerText = 'Os campos devem ser preenchidos'
        return false
    }
    
    const idadeconvertida = parseInt(idade.value)
    if (isNaN(idadeconvertida) || idadeconvertida <= 0) {
        alertas.innerText = 'O campo idade deve ser numérico e maior que 0'
        return false
    }
    const nomerepetido = alunos.some(function(aluno) {
        if(ideditado!==null && aluno.id == ideditado){
            return false
        }
    return aluno.nome.toLowerCase() === nome.value.toLowerCase()
})
    
    if(nomerepetido){
        alertas.innerText='Esse nome já existe'
        return false
    }
    return true
}
