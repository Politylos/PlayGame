import { StyleSheet, Text, View } from "react-native";
import * as SQLite from 'expo-sqlite';
import {useEffect} from "react";
import {LocalSQL} from "./functions/local_SQL"
import {Server} from "./functions/Download"
async function LoadDatabase() {
  const db = await LocalSQL.Create()
}
async function CreateAccount(db,Username,password, autoLogin) {
  const serv = new Server("http://10.0.0.56:4444");
  serv.CreateUser(Username, password).then((user) => {
    console.log(user)
    if (user.hasOwnProperty("UserName") && user.hasOwnProperty("Password")) {
      db.LogoutUsers(autoLogin).then(() => {
        db.AddUser(user["UserName"], user["Password"], 1, autoLogin, 1).then((response) => {
          db.Close().then(() => {
            return response;
          });
        });
      });
    }
  })
}
async function dowloadSystem(db,system) {
  const serv = new Server("http://10.0.0.56:4444");
  serv.GetGameSystem(system).then((result) => {
    db.AddGameSystem(result).then(() => {
      db.Close().then(() => {
        return true
      })
    });
  })
}

async function loadDB(){
  LocalSQL.Create().then((db)=>{
    CreateAccount(db,'politylos','password',1).then((result)=>{
      LocalSQL.Create().then((db2)=>{
        dowloadSystem(db2,'Horde Mode 40K');
      })
    })
  })
}
export default function Page() {
  useEffect(() => {
    // declare the data fetching function
    const fetchData = async () => {
      const data = await loadDB();
    }


    // call the function
    fetchData()
        // make sure to catch any error
        .catch(console.error);
  }, [])
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.subtitle}>This is the first page of your app.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
});
