
// Typescript is a strict type once me mentioned  its type it should me maintained
let value: number
value = 8
console.log(value)
let value1: number | string //union types

// array
let names = ['john','snow']
// names.push(3) throws error bcz names is in string type

let stringarr : string[]
stringarr=['re','er']
// stringarr=[3,2,4]

let stringornumarr : (string|number)[]
stringornumarr = [3,'gt']

// objects 
let user = {
    username:'heloeser',
    age:22,
    isAdmin:true,
}
// user.username = 7 we cant assign bcz it takes string type whn we assign username
// user.phonenumber=9484 //throws error bcx there is no phone property

let userobj : {
    username:string;
    age:number;
    isadmin?:boolean;
}
userobj = {
    username:'ok',
    age:32
}

//any

let testany;

testany =4
testany ='te'

let anyarr : any[];
anyarr = ['r',4]

let anyobj ;
anyobj={
    hf:'fe',
    fe:3
}

//functions
let multiple = (num:string)=>{
    return 'hi'
}
let multiple1 = (num:string):string=>{
    return 'hi'
}
// void doesnt return
let multiple2 = (num:string):void=>{
    console.log('ji')
}

let sum = (num1:number,num2:number,another?:number):number=>{
    return num1 + num2
}
sum(4,3)

//type aliases
let ipobj=(user:{name:string,age:number,phone?:number})=>{
    console.log('hi')
}
// since params as long we need to define and code clumsy to overcome we do type aliases
// typr alasis we can use anywhere
type usertype ={
    username:string;
    age:number;
    phone?:string;
}

let btrfunc = (user:usertype) =>{
console.log(user.username)
}

type myfunc = (a:string,b:number) => void

const mywrite: myfunc = () =>{} 

type usertype2 ={
    username:string,
    theme:"dark" | 'light'
}

let type2 : usertype2 = {
 username:'hu',
 theme:'dark' //it must be above given val
}

// Interface

interface Iuser{
    username:string;
    email:string;
    pno:number;
}

interface Iemp extends Iuser{
    empid:number
}
const client:Iuser = {
    username:'hi',
    email:'re',
    pno:34,
}
const emp:Iemp = {
    username:'hi',
    email:'re',
    pno:34,
    empid:1
}

//Generics

interface IAuthor{
    id:number;
    username:string;
}
interface Icategory<T>{
    id:string;
    title:string;
    extra:T[]
}

const objval : Icategory<string> ={
    id:'e',
    title:'',
    extra:['fr']
}

// interface extends 
type typeval = {
    extval:number,
    id:number
}
interface myval1<T extends object>{
    name:string,
    no:number,
    extra:T[]
}

const myval2 : myval1<typeval> ={
    name:'g',
    no:4,
    extra:[{extval:3,id:4}]
}


//type alais and type Assertions

interface name{
    name:string
}
interface age{
    age:number
}
type employee = name & age

const vals : employee ={
    name:'hu',
    age:24
}

// let employee = vals as employee