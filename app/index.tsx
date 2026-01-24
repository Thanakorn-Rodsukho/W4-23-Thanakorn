import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState("")

    useEffect(() => {
        loadAnimal()
    }, [])

    async function saveAnimal() {
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
    }

    async function loadAnimal() {
        const a = await AsyncStorage.getItem("animal")
        setAnimalName(a!.toString())
        if (a == "") {
            setAnimalName("ยังไม่ได้บันทึกค่า")
        } else {
            setAnimalName(a!)
        }
    }

    async function removeAnimal() {
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }

    return (

        <View style={myStyles.container}>

            <View style={myStyles.card}>
                <Text style={myStyles.textTitle}>
                    Animals Name
                </Text>

                <Image
                    source={{ uri: "https://static.wikia.nocookie.net/gensin-impact/images/f/f5/Icon_Emoji_Paimon%27s_Paintings_44_Columbina_1.png/revision/latest?cb=20250915173316" }}
                    style={{ width: 100, height: 100 }}
                />

                <Text>
                    Animals : {animalName}
                </Text>

                <TextInput style={myStyles.input} value={value} onChangeText={setValue} placeholder='กรอกชื่อสัตว์' />

                <TouchableOpacity style={myStyles.box} onPress={saveAnimal}>
                    <Text style={{ textAlign: "center" }}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity style={myStyles.box2} onPress={removeAnimal}>
                    <Text style={{ textAlign: "center" }}>Delete</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const myStyles = StyleSheet.create({

    textTitle: {
        fontSize: 20,
        fontWeight: 800
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "lightsteelblue"
    },
    input: {
        borderWidth: 1,
        borderRadius: 10,
        width: "80%"
    },
    box: {
        justifyContent: "center",
        width: "30%",
        height: 30,
        backgroundColor: "lightgreen",
        borderRadius: 5,
        margin: 5
    },
    box2: {
        justifyContent: "center",
        width: "30%",
        height: 30,
        backgroundColor: "crimson",
        borderRadius: 5,
        margin: 5
    },
    card: {
        justifyContent: "center",
        alignItems: "center",
        width: "80%",
        backgroundColor: "gainsboro",
        borderRadius: 15,
    }
})