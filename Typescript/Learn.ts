//Type Annotations

let id:number = 5
let company:string = "hi"
let value:boolean = true
let arr: number[] = [12,1,4]
let arr1: (number|string)[] = [12,1,4]

let x:any = "i"
let xarr: any[] = [1,'r',2]
const concatvalues = (a:string,b:string):string =>{
    return a+b
}


//Interface for obj

interface UserInterface{
    id:number,
    name:string,
    age?:number //data||undefined
    greet(message:string):void
}

const user : UserInterface = {
    name:'varun',
    id:1,
    greet(message){
        console.log(message)
    }
}

// if we access age it throws undefined nt null


//unions and intersections - to combine multiple type for single fields

const printid = (id:string|number|boolean|number[])=>{
    console.log('id',id)
}
printid(121)
// to overcome lengthy types we use types

type IDfieldtype = string|number|boolean|number[]

const printid1 = (id:IDfieldtype)=>{
    console.log('id',id)
}
printid1(121)

//&

interface Businesspartner {
    name:string,
    creditscore:number
}

interface userIdentity{
    id:number,
    email:string
}

type employee = Businesspartner & userIdentity

const useride = (employee:employee):void =>{
    console.log('contract signed by'+employee.name);
}
useride({name:'de',id:12,email:'e@1d',creditscore:1})


//Enums
//for errors different values andwe can access values

enum loginerror {
    unauth="unauth",
    nouser="nouser",
    wrong="wrong"
}

const login = (error:loginerror)=>{
    console.log(error);
}
console.log(login(loginerror.nouser))


//Generics - to accept various typeof datatype

class storagecontainer <T>{
    private contents : T[]
    constructor(){
        this.contents = []
    }
    additem(item:T):void{
        this.contents.push(item)
    }
    getitem(idx:number):T|undefined{
        return this.contents[idx]
    }
}

const username = new storagecontainer<string>()

username.additem('echi')
username.additem('erbr')
console.log(username.getitem(1))//erbr

const username1 = new storagecontainer<number>()

username1.additem(12)
username1.additem(12)
console.log(username.getitem(1))//erbr

// if we dnt wntto modify obj we can use readonly in userinterface
interface UserInterface1{
   readonly id:number,
    name:string,
    age?:number //data||undefined
}