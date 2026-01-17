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

            <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Wiki_Loves_Birds_Logo.png/794px-Wiki_Loves_Birds_Logo.png" }}
                style={{ width: 100, height: 100 }}
            />

            <Text>
                Animals : {animalName}
            </Text>



            <TextInput style={myStyles.input} value={value} onChangeText={setValue} />

            <TouchableOpacity onPress={saveAnimal}>
                <Text>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal}>
                <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "lightgreen"
    },
    input: {
        borderWidth: 1,
        borderRadius: 20,
        width: "80%"
    },

})