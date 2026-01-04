import { useReducer, useRef } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

export default function App() { 

  // Stocke le nombre précédent pour les calculs
  const prev_nbr = useRef(null);

  // Stocke l’opération choisie (+, -, x, /)
  const op = useRef(null);

  // Reducer principal qui gère toute la logique de la calculatrice
  const redu = (current_nbr, action) => {

    switch(action){

      // Lorsqu’on clique sur +
      case "+":{
        prev_nbr.current = current_nbr;
        op.current = "+";
        return "";
      }

      // Lorsqu’on clique sur -
      case "-":{
        prev_nbr.current = current_nbr;
        op.current = "-";
        return "";
      }

      // Multiplication
      case "x":{
        prev_nbr.current = current_nbr;
        op.current = "x";
        return "";
      }

      // Division
      case "/":{
        prev_nbr.current = current_nbr;
        op.current = "/";
        return "";
      }

      // Réinitialiser la calculatrice
      case "C":{
        prev_nbr.current = null;
        op.current = null;
        return "";
      }

      // Calcul du résultat
      case "=":{
        switch (op.current){
          case "+": return parseFloat(prev_nbr.current) + parseFloat(current_nbr);
          case "-": return parseFloat(prev_nbr.current) - parseFloat(current_nbr);
          case "x": return parseFloat(prev_nbr.current) * parseFloat(current_nbr);
          case "/":
            // Vérification division par zéro
            return current_nbr != 0 
              ? parseFloat(prev_nbr.current) / parseFloat(current_nbr) 
              : "Erreur";
        }
      }

      // Ajouter les chiffres tapés à l’écran
      default:
        return current_nbr.toString() + action.toString();
    }
  };

  // useReducer pour gérer l’écran de la calculatrice
  const [nbr, disp] = useReducer(redu, "");

  return (
    <View style={styles.container}>
      {/* Écran d’affichage */}
      <Text style={styles.zdt}>{nbr}</Text>

      {/* Boutons */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(7)}><Text style={styles.number}>7</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(8)}><Text style={styles.number}>8</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(9)}><Text style={styles.number}>9</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("+")}><Text style={styles.number}>+</Text></TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(4)}><Text style={styles.number}>4</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(5)}><Text style={styles.number}>5</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(6)}><Text style={styles.number}>6</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("-")}><Text style={styles.number}>-</Text></TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(1)}><Text style={styles.number}>1</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(2)}><Text style={styles.number}>2</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(3)}><Text style={styles.number}>3</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("x")}><Text style={styles.number}>×</Text></TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("C")}><Text style={styles.number}>C</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(0)}><Text style={styles.number}>0</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("=")}><Text style={styles.number}>=</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("/")}><Text style={styles.number}>÷</Text></TouchableOpacity>
      </View>
    </View>
  );
}
