import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";


interface Kad{
  name: string;
  image: string;
  imageBack: string;
  types: KadType[];
}

interface KadType {
  type: {
    name: string;
    url: string;
  }
}

const colorsByType = { 
  grass: "green",
  fire: "orange",
  water: "blue",
  bug: "lightgreen",
  normal: "lightgray",
  poison: "purple",
  electric: "yellow",
  ground: "brown",
  fairy: "pink",
  fighting: "red",
  psychic: "violet",
  rock: "darkgray",
  ghost: "indigo",
  ice: "cyan",
  dragon: "darkblue",
  dark: "black",
  steel: "silver",
  
 } 

export default function Index() {
  const [kads, setData] = useState<Kad[]>([]);

  console.log((JSON.stringify(kads, null, 2)));


  useEffect(() => {
    // fetch data

    fetchData();

   }, []);

   async function fetchData() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=20");
      const data = await response.json();

      // fetch details for each kad in parallel

      const detailedKads = await Promise.all(
        data.results.map(async (kad: any) => {
          const res = await fetch(kad.url);
          const details = await res.json();
          return {
            name: details.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types
          };
        })
      );


      setData(detailedKads);
    }
    
    catch (error) {
      console.log(error);
    }

  }

  return (
    <ScrollView

      contentContainerStyle={{

        gap:16,
        padding:16,
      }}
    >
      {
        kads.map((kad) => (
          <Link key={kad.name} href={{pathname: "/details", params: {name: kad.name}} }
            style={{
            backgroundColor: colorsByType[kad.types[0].type.name as keyof typeof colorsByType] || 'white',
            padding: 20,
            borderRadius: 20,

          }}
          >
          <View >
            <Text style={styles.name}>{kad.name}</Text>
            <Text style={styles.type}>{kad.types[0].type.name}</Text>

            <View style={{ 
              flexDirection: 'row',
             }} >

            <Image source={{ uri: kad.image }}  style={{ width: 100, height: 100 }} />
            <Image source={{ uri: kad.imageBack }}  style={{ width: 100, height: 100 }} />
            </View>

          </View>
          </Link>

        ))
      }


    </ScrollView>


  );
}


const styles = StyleSheet.create({
  name: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  type: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
  }



});