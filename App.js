import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

const BUTTON_ROWS = [
  ["C", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "=","⌫"],
];

const OPERATORS = ["÷", "×", "−", "+"];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [resetNext, setResetNext] = useState(false);

  const calculate = (a, b, op) => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (Number.isNaN(numA) || Number.isNaN(numB)) return "0";

    switch (op) {
      case "+":
        return String(numA + numB);
      case "−":
        return String(numA - numB);
      case "×":
        return String(numA * numB);
      case "÷":
        return numB === 0 ? "Error" : String(numA / numB);
      default:
        return String(numB);
    }
  };

  const handlePress = (btn) => {
    if (btn === "C") {
      setDisplay("0");
      setPreviousValue(null);
      setOperator(null);
      setResetNext(false);
      return;
    }

    if (btn === "⌫") {
      if (display === "Error" || resetNext) {
        setDisplay("0");
        setResetNext(false);
        return;
      }
      if (display.length <= 1 || (display.length === 2 && display.startsWith("-"))) {
        setDisplay("0");
      } else {
        setDisplay(display.slice(0, -1));
      }
      return;
    }

    if (btn === "±") {
      if (display === "0" || display === "Error") return;
      setDisplay(display.startsWith("-") ? display.slice(1) : `-${display}`);
      return;
    }

    if (btn === "%") {
      if (display === "Error") return;
      const val = parseFloat(display) / 100;
      setDisplay(String(val));
      return;
    }

    if (btn === ".") {
      if (resetNext || display === "Error") {
        setDisplay("0.");
        setResetNext(false);
        return;
      }
      if (!display.includes(".")) {
        setDisplay(`${display}.`);
      }
      return;
    }

    if (OPERATORS.includes(btn)) {
      if (display === "Error") return;

      if (previousValue !== null && operator && !resetNext) {
        const result = calculate(previousValue, display, operator);
        setDisplay(result);
        setPreviousValue(result === "Error" ? null : result);
      } else {
        setPreviousValue(display);
      }
      setOperator(btn);
      setResetNext(true);
      return;
    }

    if (btn === "=") {
      if (previousValue === null || !operator) return;
      const result = calculate(previousValue, display, operator);
      setDisplay(result);
      setPreviousValue(null);
      setOperator(null);
      setResetNext(true);
      return;
    }

    if (display === "0" || resetNext || display === "Error") {
      setDisplay(btn);
      setResetNext(false);
    } else if (display.length < 12) {
      setDisplay(`${display}${btn}`);
    }
  };

  const getButtonStyle = (btn) => {
    if (OPERATORS.includes(btn) || btn === "=") {
      const isActive = operator === btn && resetNext;
      return [
        styles.button,
        styles.operatorButton,
        isActive && styles.activeOperator,
      ];
    }
    if (["C", "±", "%"].includes(btn)) {
      return [styles.button, styles.utilityButton];
    }
    return [styles.button, styles.numberButton];
  };

  const getTextStyle = (btn) => {
    if (["C", "±", "%"].includes(btn)) {
      return [styles.buttonText, styles.utilityText];
    }
    return styles.buttonText;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.displayContainer}>
        <Text style={styles.expressionText} numberOfLines={1}>
          {previousValue !== null && operator ? `${previousValue} ${operator}` : ""}
        </Text>
        <Text
          style={styles.displayText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {display}
        </Text>
      </View>

      <View style={styles.keypad}>
        {BUTTON_ROWS.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  ...getButtonStyle(btn),
                  btn === "0" && styles.zeroButton,
                ]}
                onPress={() => handlePress(btn)}
                activeOpacity={0.7}
              >
                <Text style={getTextStyle(btn)}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  displayContainer: {
    width: "100%",
    maxWidth: 420,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: "flex-end",
  },
  expressionText: {
    color: "#8E8E93",
    fontSize: 24,
    marginBottom: 6,
  },
  displayText: {
    color: "#FFFFFF",
    fontSize: 64,
    fontWeight: "300",
  },
  keypad: {
    width: "100%",
    maxWidth: 420,
    paddingHorizontal: 12,
    paddingBottom: 20,
    gap: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    gap: 12,
  },
  button: {
    flex: 1,
    height: 76,
    borderRadius: 38,
    justifyContent: "center",
    alignItems: "center",
  },
  zeroButton: {
    flex: 2.12,
    alignItems: "flex-start",
    paddingLeft: 30,
  },
  numberButton: {
    backgroundColor: "#333333",
  },
  utilityButton: {
    backgroundColor: "#A5A5A5",
  },
  operatorButton: {
    backgroundColor: "#FF9F0A",
  },
  activeOperator: {
    backgroundColor: "#FFFFFF",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "400",
  },
  utilityText: {
    color: "#000000",
  },
});