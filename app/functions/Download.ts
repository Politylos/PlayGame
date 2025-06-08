import { fetch } from 'expo/fetch';
import * as Crypto from 'expo-crypto';
export class Server {
    private website : string = null;
    public constructor(website) {
        this.website = website
    }
    private async fetch(url:string,type="GET",values=null){
        console.log(values);
        const resp = await fetch(url, {
            body:JSON.stringify(values),
            method: type,
            headers: { Accept: 'text/event-stream' ,'Access-Control-Allow-Origin': '*'},
        });
        const got = await resp.json();
        return got;
    }
    public async test(){
        return this.fetch('http://10.0.0.56:4444/login');
    }
    public async Login(name:string,password:string){
        let hashed  = await Crypto.digestStringAsync(
            Crypto.CryptoDigestAlgorithm.SHA256,
            password
        );
        return this.fetch(this.website+'/login','POST',{"UserName":name,"Password":hashed});
    }
    public async CreateUser(name:string,password:string){
        let hashed  = await Crypto.digestStringAsync(
            Crypto.CryptoDigestAlgorithm.SHA256,
            password
        );
        return this.fetch(this.website+'/CreateUser','POST',{"UserName":name,"Password":hashed});
    }
    public async GetGameSystem(name:string){
        return this.fetch(this.website+'/System','POST',{"System":name});
    }
}