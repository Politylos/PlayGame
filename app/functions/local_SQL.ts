import * as SQLite from "expo-sqlite";
import {SQLiteDatabase} from "expo-sqlite";
export class LocalSQL {
    private db: SQLiteDatabase | null = null;
    public static async Create(){
        return new this(await this.Connect())
    }
    public constructor(db: SQLiteDatabase) {
        this.db = db;
    }
    public async Close(){
        this.db.closeAsync();
    }
    private static async Connect(initTables : boolean = true){
        const database = await SQLite.openDatabaseAsync('Games_Database');
        if (initTables){
            console.log("Creating tables")
            this.CreateDatabase(database)
        }
        return database;
    }
    public async CreateGame(name,GameSystem,Size,players,UserID){
        await this.db.runAsync("INSERT INTO Games (GameName,Players,GameSystem_ID,Size,User_ID) VALUES (?,?,?,?);",[name,players,GameSystem,Size,UserID]);
        return true;
    }
    public async DropTables(){
        await this.db.execAsync(`
          drop table if EXISTS Users;
          DROP TABLE IF EXISTS Games;
          DROP TABLE IF EXISTS Armies;
           DROP TABLE IF EXISTS CardGroupings;
           DROP TABLE IF EXISTS GameCards;
            DROP TABLE IF EXISTS GameSystems;
        `);
    }
    public static async CreateDatabase(db){
        await db.execAsync(`
      PRAGMA journal_mode = WAL;
      
      CREATE TABLE IF NOT EXISTS Users (
      User_ID INTEGER NOT NULL UNIQUE,
      UserName STRING NOT NULL UNIQUE, 
      LoggedIn INTEGER,
      AutoSignIn INTEGER,
      Current INTEGER ,
      Password STRING
      );
       CREATE TABLE IF NOT EXISTS Games (
         Game_ID INTEGER PRIMARY KEY NOT NULL,
         GameName STRING,
         Players VARCHAR(500),
         GameSystem_ID INTEGER NOT NULL,
         Rounds VARCHAR(6000),
         Size INTEGER,
         User_ID INTEGER NOT NULL
         );
          CREATE TABLE IF NOT EXISTS Armies (
         Army_ID INTEGER NOT NULL UNIQUE,
         GameSystem_ID INTEGER NOT NULL,
         ArmyName STRING NOT NULL,
         ArmyDescription STRING);
         CREATE TABLE IF NOT EXISTS GameSystems (
         GameSystem_ID INTEGER NOT NULL UNIQUE,
         GameName STRING NOT NULL,
         GameDescription STRING,
         GameImage TEXT,
         GameRules VARCHAR(10000)
         );
          CREATE TABLE IF NOT EXISTS CardGroupings (
         CardGrouping_ID INTEGER NOT NULL UNIQUE,
         GroupName STRING NOT NULL,
         GroupDescription STRING,
         GameSystem_ID NOT NULL);
          CREATE TABLE IF NOT EXISTS GameCards (
         Card_ID INTEGER NOT NULL UNIQUE,
         CardName STRING NOT NULL,
         CardDescription STRING NOT NULL,
         CardGrouping_ID INTEGER NOT NULL,
         OnlyOne INTEGER,
         points VARCHAR(100));
 
  `);
    }
    public async  LogoutUsers(autologin = false){
       const data = await this.db.getAllAsync("SELECT * FROM Users WHERE LoggedIn=1");
       for (const user of data){
           if (autologin){
               await this.db.runAsync('UPDATE Users SET LoggedIn = 0, Password=NULL, AutoSignIn=0 WHERE User_ID = ?',[user["User_ID"]]);
           }else{
               await this.db.runAsync('UPDATE Users SET LoggedIn = 0, Password=NULL WHERE User_ID = ?',[user["User_ID"]]);
           }

       }
    }
    public async AddUser(name,Password,Current=1,AutoSign=0,loggedin=1){
        await this.db.runAsync('INSERT INTO Users (UserName, LoggedIn,AutoSignIn, Current,Password) VALUES (?,?,?,?,?)',[name,loggedin,AutoSign,Current,Password]);
        let sql = 'SELECT * FROM Users WHERE UserName = ?';
        let data = await this.db.getFirstAsync(sql,[name]);
        return data !=null;
    }
    public async GetCurrentUser(){
        return await this.db.getFirstAsync('SELECT * FROM Users WHERE Current = 1;');
    }
    public async GetUserGames(User_ID,system = null){
        let sql = 'SELECT * FROM Games WHERE User_ID = ?';
        let data = null;
        if (system != null){
            sql+='AND GameSystem_ID = ?';
            data = await this.db.getAllAsync(sql,[User_ID,system]);
        }
        else{
            data = await this.db.getAllAsync(sql,[User_ID]);
        }
        return data
    }
    public async AddGameSystem(data){
        if (data.hasOwnProperty("System") &&data.hasOwnProperty("Grouping") &&data.hasOwnProperty("Cards")){
            await this.db.runAsync('INSERT INTO GameSystems (GameSystem_ID,GameName,GameDescription,GameImage,GameRules) VALUE (?,?,?,?);',[data["System"]["GameSystem_ID"],data["System"]["GameName"],data["System"]["GameDescription"],data["System"]["GameImage"],data["System"]["GameRules"]]);
            for (let i=0; i < data["Grouping"].length; i++){
                await this.db.runAsync('INSERT INTO CardGroupings (CardGrouping_ID,GroupName,GroupDescription,GameSystem_ID) VALUE (?,?,?,?);',[data["Grouping"][i]["CardGrouping_ID"],data["Grouping"][i]["GroupName"],data["Grouping"][i]["GroupDescription"],data["Grouping"][i]["GameSystem_ID"]]);
            }
            for (let i=0; i < data["Cards"].length; i++){
                await this.db.runAsync('INSERT INTO GameCards (Card_ID,CardName,CardDescription,CardGrouping_ID,OnlyOne,points) VALUE (?,?,?,?,?,?);',[data["Cards"][i]["Card_ID"],data["Cards"][i]["CardName"],data["Cards"][i]["CardDescription"],data["Cards"][i]["CardGrouping_ID"],data["Cards"][i]["OnlyOne"],data["Cards"][i]["points"]]);
            }
        }

        //let sql = 'SELECT * FROM Users WHERE UserName = ?';
        //let data = await this.db.getFirstAsync(sql,[name]);
        //return data !=null;
    }
    public async GetGame(Game_ID){
        return await this.db.getFirstAsync('SELECT * FROM Games WHERE Game_ID = ?',[Game_ID]);
    }
    public async GetSystem(systemID){
        return await this.db.getFirstAsync('SELECT * FROM GameSystems WHERE GameSystem_ID = ?',[systemID]);
    }
    public async GetAllSystems(){
        return await this.db.getAllAsync('SELECT * FROM GameSystems WHERE GameSystem_ID = ?');
    }
    public async GetFactions(systemID){
        return await this.db.getAllAsync('SELECT * FROM Armies WHERE GameSystem_ID = ?',[systemID]);
    }
    public async GetCardGroupings(systemID){
        return await this.db.getAllAsync('SELECT * FROM CardGroupings WHERE GameSystem_ID = ?',[systemID]);
    }
    public async GetCards(Grouping){
        return await this.db.getAllAsync('SELECT * FROM CardGroupings WHERE CardGroup_ID = ?',[Grouping]);
    }
}