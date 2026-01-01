import { useReducer, useRef } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

export default function App() { 
  const prev_nbr=useRef(null)
  const op=useRef(null)
  const redu=(current_nbr,action)=>{
    switch(action){
      case "+":{
        prev_nbr.current=current_nbr
        op.current="+"
        console.log(prev_nbr)
        console.log(op)
        return ""
      }
      case "-":{
        prev_nbr.current=current_nbr
        op.current="-"
        console.log(prev_nbr)
        console.log(op)
        return ""
      }
      case "x":{
        prev_nbr.current=current_nbr
        op.current="x"
        return ""
      }
      case "/":{
        prev_nbr.current=current_nbr
        op.current="/"
        console.log(prev_nbr)
        console.log(op)
        return ""
      }
      case "C":{
        prev_nbr.current=null
        op.current=null
        return ""
      }
      case "=":{
        switch (op.current){
          case "+": return parseFloat(prev_nbr.current)+parseFloat(current_nbr)
          case "-": return parseFloat(prev_nbr.current)-parseFloat(current_nbr)
          case "x": return parseFloat(prev_nbr.current)*parseFloat(current_nbr)
          case "/": {
            
            return current_nbr!=0?parseFloat(prev_nbr.current)/parseFloat(current_nbr):"Erreur"
          }
        }
      }
      default: return current_nbr.toString()+action.toString()
    }
    
  }
  const [nbr,disp]=useReducer(redu,"")
  return (
    <View style={styles.container}>
      <Text style={styles.zdt}>{nbr}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(7)}>
          <Text style={styles.number}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(8)}>
          <Text style={styles.number}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(9)}>
          <Text style={styles.number}>9</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("+")}>
          <Text style={styles.number}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(4)}>
          <Text style={styles.number}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}onPress={()=>disp(5)}>
          <Text style={styles.number}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}onPress={()=>disp(6)}>
          <Text style={styles.number}>6</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn}onPress={()=>disp("-")}>
          <Text style={styles.number}>-</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn}onPress={()=>disp(1)}>
          <Text style={styles.number}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(2)}>
          <Text style={styles.number}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(3)}>
          <Text style={styles.number}>3</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("x")}>
          <Text style={styles.number}>×</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("C")}>
          <Text style={styles.number}>C</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp(0)}>
          <Text style={styles.number}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("=")}>
          <Text style={styles.number}>=</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={()=>disp("/")}>
          <Text style={styles.number}>÷</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap:20
  },
  zdt:{
    borderWidth:1,
    width:300,
    padding:10,
    borderRadius:10,
    fontSize:20
  },
  row:{
    flexDirection:"row",
    gap:20
  },
  btn:{
    backgroundColor:"#CCC",
    padding:10,
    width:60,
    borderRadius:10
  },
  number:{
    textAlign:"center",
    fontSize:20
  }
})