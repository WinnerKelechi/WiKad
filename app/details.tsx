import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";


export default function Details() {

    const params = useLocalSearchParams();

    //console.log(params.name);

    useEffect( () => {
        // fetch details for kad with params.name
        fetchSec( params.name as string) ;
    }, []);

    async function fetchSec(name: string){
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.name}`);
            const data = await response.json();

            return{
                name: data.name,
                image: data.sprites.front_default,
                imageBack: data.sprites.back_default,
                types: data.types
            }

        } catch (error) {
            console.log(error);
        }
    }

  return (
    <>
    <Stack.Screen options={{ title: params.name}} />
    <ScrollView
      contentContainerStyle={{
        gap:16,
        padding:16,
      }}
    >

        {
            /* Display details for the kad here */
            <View>

                <Text>Details for {params.name}</Text>
                <Text style={{color:"red"}}> Winner Kelechi Did It </Text>



            </View>
        }


    </ScrollView>
    </>

  );
}


const styles = StyleSheet.create({

});