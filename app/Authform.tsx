import React, { useState } from "react";
import { View, Text, TextInput, Button, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Authform() {
  const [input, setInput] = useState({ username: "", password: "" });
  const [role, setRole] = useState("Student");
  const [remember, setRemember] = useState(false); 

  const handleSubmit = () => {
    console.log("Form Data:", input, "Role:", role, "Remember me:", remember);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <Text>Username:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter username"
        value={input.username}
        onChangeText={(text) => setInput({ ...input, username: text })}
      />

      <Text>Password:</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={input.password}
        onChangeText={(text) => setInput({ ...input, password: text })}
      />

      <TouchableOpacity>
        <Text style={styles.link}>Forgot your password?</Text>
      </TouchableOpacity>

      <Text>Role:</Text>
      <Picker selectedValue={role} onValueChange={(itemValue) => setRole(itemValue)}>
        <Picker.Item label="Student" value="Student" />
        <Picker.Item label="Teacher" value="Teacher" />
      </Picker>

      <View style={styles.switchContainer}>
        <Text>Remember me</Text>
        <Switch
          value={remember}
          onValueChange={(value) => setRemember(value)}
        />
      </View>

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  link: {
    color: "blue",
    marginVertical: 10,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    justifyContent: "space-between",
  },
});
