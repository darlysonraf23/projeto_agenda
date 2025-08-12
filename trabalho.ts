class contato{
  nome : string;
  numero : number;
  email : string;
  constructor(  nome : string,numero : number,email : string){
    this.nome = nome;
    this.numero = numero;
    this.email = email;
  }
}
class chamada{    
amazenamento : contato [];
constructor(){
  this.amazenamento = [];
}
adicionar():void{
  let adicionar1 : string = prompt("digite um nome")!;
  let numero  = prompt('digite um numero');
  let adicionar3 : string = prompt("digite o seu email")!;
  let numero1 = Number(numero);
  if(isNaN(numero1)){
  alert("Numero invalido");
  }else{
  if(!adicionar1 || !numero || !adicionar3 || !numero1){
  alert('preecha todos os campos para adicionar');
  return;
  }
  let contato1 = new contato(adicionar1,numero1,adicionar3);
  this.amazenamento.push(contato1);
  alert("seu contato foi adicionador")
  }
}
lista():void{
  if(this.amazenamento.length === 0){
alert("voce nao possei nenhum contato volte e adicione um numero para aparece na lista")
  }else{
   let meio = "lista de contato : \n";
  for(let g : number = 0 ; g < this.amazenamento.length ; g++){
 meio = meio + "\n nome >" + this.amazenamento[g].nome + "\n numero >" + this.amazenamento[g].numero +"\n email >"+ this.amazenamento[g].email + '\n  ';
  }
   alert(meio);   
}}
excluir():void{
if(this.amazenamento.length === 0){
alert("nao possei nenhum contato para excluir")
}else{  
let meio = "contato: \n";
for(let y : number = 0; y < this.amazenamento.length ; y++){
  meio = meio + (y+1) +"\n nome > " + this.amazenamento[y].nome + "\n numero > "+ this.amazenamento[y].numero +"\n email > "+ this.amazenamento[y].email + "\n" 
}
let h : number = Number(prompt(meio + "\n digite um numero que voce quera excluir"));
if(!h){
alert('operacao cancelada');
return;
}
this.amazenamento.splice(h-1,1);
alert('Contato excluir com sucesso');
}}
editar() :void{
 if(this.amazenamento.length === 0){
alert("voce nao tem nenhum contato para editar")
 }
 else{ 
let lista = "Lista: \n";
for(let i = 0; i < this.amazenamento.length;i++){
lista = lista + "->" +(i + 1)+ " Nome: " +(this.amazenamento[i].nome)+ " | Numero: " +(this.amazenamento[i].numero)+ " | Email: "+(this.amazenamento[i].email)+ "\n"; 
}
let resposta:number;
resposta = Number(prompt(lista+ "Escolha um numero para editar:"));
if(resposta >= 1 && resposta <= this.amazenamento.length){
let qual:number;
qual = Number(prompt('Qual voce deseja editar?: \n1->Nome: \n2->Numero \n3->Email')!);
if(qual == 1){
let editarnome:string;
editarnome = String(prompt('Editar nome:')!);
this.amazenamento[resposta-1].nome = editarnome;
alert('Nome editado com sucesso');
}else if(qual == 2){
let editarnumero:number;
editarnumero = Number(prompt('Editar numero:')!);
this.amazenamento[resposta-1].numero = editarnumero; 
alert('Numero adicionado com sucesso');
}else if(qual == 3){
let editaremail:string;
editaremail = String(prompt('digite um email')!);
this.amazenamento[resposta-1].email = editaremail;
alert('Email editado com sucesso');
}else{
alert('opcao invalida');
}
}else{
alert('numero invalido');
} 
}
}
}
let io = new chamada();
let opcao : boolean = true;
while(opcao){
let perguntas : string = prompt("Escolha uma opcao abaixo: \n 1 - adicionar \n 2 - editar \n 3 - lista de contato \n 4 - excluir \n 5 - sair")!;
if(perguntas == "1"){
  io.adicionar();
}
if(perguntas == "2"){
io.editar();
}
if(perguntas == "3"){
  io.lista();
}
if(perguntas == "4"){
io.excluir();
}if(perguntas == "5"){
  opcao = false;
  alert("Obrigados a todos")
} }