
import { Accelerometer } from 'expo-sensors';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const answers = [
  'БУДЕ, ЯК БОГ ДАСТЬ',
  'НЕ ВСЕ ОДРАЗУ, КОЗАЧЕ',
  'ЗОРІ ВЖЕ ВСЕ ВИРІШИЛИ',
  'НЕ ГНІВИ ДОЛЮ',
  'ЩЕ НЕ ВЕЧІР!',
  'ЯК КАРТА ЛЯЖЕ',
  'НЕ ЧАС КОЗАКУВАТИ',
  'ДОБРОМУ БУТИ — ДОБРО Й БУДЕ',
  'А МОЖЕ, НЕ ТРЕБА?',
  'ДОЛЯ ЗНАЄ КРАЩЕ',
  'ЩАСТЯ ВЖЕ БЛИЗЬКО',
  'НЕ БИЙ БАЙДИКИ — ДІЙ',
  'БУДЕ ТОБІ НАУКА',
  'ТРИМАЙ КУРС, КОЗАЧЕ',
  'НЕХАЙ БУДЕ ПО-ТВОЄМУ',
  'ХМАРИ РОЗІЙДУТЬСЯ',
  'НЕ ВСЕ ТАК ПРОСТО',
  'ЧАС ПОКАЖЕ',
  'ЗАВТРА БУДЕ ВИДНО',
  'НЕ СПОКУШАЙ ДОЛЮ',
  'ТАКОГО ЩЕ НЕ БУЛО!',
];

export default function HomeScreen() {
  const [answer, setAnswer] = useState('ПИТАЙ, Я СЛУХАЮ');
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const answerOpacity = useRef(new Animated.Value(1)).current;
  const lastShake = useRef(0);
  const lastAnswerTime = useRef(0);

  const shakeBall = () => {
    const now = Date.now();

if (now - lastAnswerTime.current < 500) {
  return;
}

lastAnswerTime.current = now;
answerOpacity.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: -1,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 1,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -1,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 1,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -0.7,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
        ]).start(() => {
      setAnswer(randomAnswer);

      Animated.timing(answerOpacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }).start();
    });

    let randomAnswer = answers[
      Math.floor(Math.random() * answers.length)
    ];

    while (answers.length > 1 && randomAnswer === answer) {
      randomAnswer = answers[
        Math.floor(Math.random() * answers.length)
      ];
    }
  }; useEffect(() => {
  if (Platform.OS === 'web') {
    return;
  }

  Accelerometer.setUpdateInterval(100);

  const subscription = Accelerometer.addListener(({ x, y, z }) => {
    const acceleration = Math.sqrt(x * x + y * y + z * z);
    const now = Date.now();

    if (acceleration > 1.8 && now - lastShake.current > 1500) {
      lastShake.current = now;
      shakeBall();
    }
  });

  return () => subscription.remove();
}, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.title}>MAGIC BALL</Text>
        <Text style={styles.subtitle}>
          Дізнайся, що готує тобі доля
        </Text>
      </View>

      <View style={styles.ballArea}>
        <Pressable onPress={shakeBall}>
          <Animated.View
            style={[
              styles.ball,
              {
                transform: [
                  {
                    translateX: shakeAnimation.interpolate({
                      inputRange: [-1, 1],
                      outputRange: [-13, 13],
                    }),
                  },
                  {
                    rotate: shakeAnimation.interpolate({
                      inputRange: [-1, 1],
                      outputRange: ['-5deg', '5deg'],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.innerGlow} />
            <View style={styles.ballRim} />
            <View style={styles.bottomShade} />

            <View style={styles.triangle}>
              <View style={styles.innerTriangle}>
                <Animated.Text
              style={[
              styles.answer,
              { opacity: answerOpacity },
               ]}
>
           {answer}
           </Animated.Text>
              </View>
            </View>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.instruction}>
          Подумай про своє запитання
        </Text>
        <Text style={styles.hint}>
          Торкнись кулі, щоб отримати відповідь
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080D1A',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 35,
  },
  header: {
    alignItems: 'center',
    marginTop: 35,
  },
  title: {
    color: '#EAF4FF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 5,
  },
  subtitle: {
    color: '#8195B8',
    fontSize: 14,
    marginTop: 12,
  },
  ballArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ball: {
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: '#10182A',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#263C66',
    shadowColor: '#168BFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 35,
    elevation: 25,
    overflow: 'hidden',
  },
  innerGlow: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#172D55',
    opacity: 0.55,
    top: 25,
    left: 30,
  },
  ballRim: {
    position: 'absolute',
    width: 265,
    height: 265,
    borderRadius: 135,
    borderWidth: 1,
    borderColor: 'rgba(100, 170, 255, 0.22)',
  },
  ballHighlight: {
    position: 'absolute',
    width: 125,
    height: 55,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.09)',
    top: 35,
    left: 55,
    transform: [{ rotate: '-35deg' }],
  },
  ballReflection: {
    position: 'absolute',
    width: 65,
    height: 18,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.12)',
    top: 55,
    left: 75,
    transform: [{ rotate: '-35deg' }],
  },
  bottomShade: {
    position: 'absolute',
    width: 230,
    height: 100,
    borderRadius: 120,
    backgroundColor: '#020611',
    opacity: 0.35,
    bottom: -55,
  },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 85,
    borderRightWidth: 85,
    borderBottomWidth: 150,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#168BFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -7,
    transform: [{ translateX: 2 }],
    shadowColor: '#36A9FF',
    shadowOpacity: 1,
    shadowRadius: 35,
  },
  innerTriangle: {
    position: 'absolute',
    top: 99,
    width: 135,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  answer: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 15,
  },
  footer: {
    alignItems: 'center',
    marginBottom: 35,
  },
  instruction: {
    color: '#EAF4FF',
    fontSize: 17,
    fontWeight: '600',
  },
  hint: {
    color: '#7185A8',
    fontSize: 12,
    marginTop: 10,
  },
});
