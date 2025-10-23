import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function Agendamento() {
  const [nome, setNome] = useState("");
  const [bairro, setBairro] = useState("");
  const [posto, setPosto] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [horario, setHorario] = useState("");

  // Postos por bairro
  const postosPorBairro: Record<string, string[]> = {
    Centro: ["Posto Central", "Unidade Maria Clara"],
    BelaVista: ["Posto São Francisco"],
    Quiabos: ["Posto Vila Nova", "Unidade Santa Luzia"],
    Industrial: ["Posto São José", "Clínica Popular Norte"],
  };

  // Especialidades
  const especialidades = [
    "Clínico Geral",
    "Enfermeira",
    "Dentista",
    "Pediatra",
    "Ginecologista",
  ];

  // Horários disponíveis
  const horariosDisponiveis = [
    { hora: "08:00", vagas: 3 },
    { hora: "09:00", vagas: 2 },
    { hora: "10:00", vagas: 1 },
    { hora: "11:00", vagas: 4 },
    { hora: "13:00", vagas: 2 },
    { hora: "14:00", vagas: 3 },
  ];

  const confirmarAgendamento = () => {
    if (!nome || !bairro || !posto || !especialidade || !horario) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    Alert.alert(
      "Agendamento Confirmado!",
      `Paciente: ${nome}\nBairro: ${bairro}\nPosto: ${posto}\nEspecialidade: ${especialidade}\nHorário: ${horario}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agendar Consulta</Text>

      {/* Nome */}
      <Text style={styles.label}>Nome do Paciente:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome completo"
        value={nome}
        onChangeText={setNome}
      />

      {/* Bairro */}
      <Text style={styles.label}>Bairro:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={bairro}
          onValueChange={(value) => {
            setBairro(value);
            setPosto("");
          }}
        >
          <Picker.Item label="Selecione um bairro" value="" />
          {Object.keys(postosPorBairro).map((b) => (
            <Picker.Item key={b} label={b} value={b} />
          ))}
        </Picker>
      </View>

      {/* Posto */}
      {bairro !== "" && (
        <>
          <Text style={styles.label}>Posto de Saúde:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={posto}
              onValueChange={(value) => setPosto(value)}
            >
              <Picker.Item label="Selecione um posto" value="" />
              {postosPorBairro[bairro].map((p) => (
                <Picker.Item key={p} label={p} value={p} />
              ))}
            </Picker>
          </View>
        </>
      )}

      {/* Especialidade */}
      {posto !== "" && (
        <>
          <Text style={styles.label}>Especialidade:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={especialidade}
              onValueChange={(value) => setEspecialidade(value)}
            >
              <Picker.Item label="Selecione uma especialidade" value="" />
              {especialidades.map((e) => (
                <Picker.Item key={e} label={e} value={e} />
              ))}
            </Picker>
          </View>
        </>
      )}

      {/* Horários */}
      {especialidade !== "" && (
        <>
          <Text style={styles.label}>Horário Disponível:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={horario}
              onValueChange={(value) => setHorario(value)}
            >
              <Picker.Item label="Selecione um horário" value="" />
              {horariosDisponiveis.map((h) => (
                <Picker.Item
                  key={h.hora}
                  label={`${h.hora} (${h.vagas} vagas)`}
                  value={h.hora}
                />
              ))}
            </Picker>
          </View>
        </>
      )}

      {/* Botão */}
      {horario !== "" && (
        <TouchableOpacity style={styles.button} onPress={confirmarAgendamento}>
          <Text style={styles.buttonText}>Confirmar Agendamento</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F4EA",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1A936F",
    marginVertical: 20,
  },
  label: {
    fontSize: 18,
    color: "#333",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
    elevation: 2,
  },
  pickerContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
  },
  button: {
    backgroundColor: "#1A936F",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
