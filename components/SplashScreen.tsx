import React, { useEffect, useState } from "react";
import {
	ImageBackground,
	StatusBar,
	StyleSheet,
	Text,
	View,
} from "react-native";

const VISA_TEXT = "VISA";
const CONCIERGE_TEXT = "CONCIERGE";
const TAGLINE_TEXT = "PMA · PT · KITAS";

const TYPING_SPEED = 80;
const DELAY_BEWEEN_LINES = 300;

// путь как в твоём проекте
const splashImage = require("../assets/images/splash/splash-bg.jpg");

type SplashProps = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: SplashProps) {
  const [visa, setVisa] = useState("");
  const [concierge, setConcierge] = useState("");
  const [tagline, setTagline] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function animate() {
      // VISA
      for (let i = 0; i <= VISA_TEXT.length; i++) {
        if (cancelled) return;
        setVisa(VISA_TEXT.slice(0, i));
        await wait(TYPING_SPEED);
      }

      await wait(DELAY_BEWEEN_LINES);

      // CONCIERGE
      for (let i = 0; i <= CONCIERGE_TEXT.length; i++) {
        if (cancelled) return;
        setConcierge(CONCIERGE_TEXT.slice(0, i));
        await wait(TYPING_SPEED);
      }

      await wait(DELAY_BEWEEN_LINES);

      // TAGLINE
      for (let i = 0; i <= TAGLINE_TEXT.length; i++) {
        if (cancelled) return;
        setTagline(TAGLINE_TEXT.slice(0, i));
        await wait(TYPING_SPEED);
      }

      await wait(500);

      if (!cancelled) onFinish();
    }

    animate();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={splashImage}
        style={styles.bg}
        imageStyle={styles.bgImage}
        resizeMode="cover" // фото заполняет экран по ширине
      >
        <View style={styles.textContainer}>
          {/* VISA — крупнее, как на рефе */}
          <Text style={styles.visa}>{visa}</Text>
          {/* CONCIERGE — меньше, но всё ещё жирный кэпс */}
          <Text style={styles.concierge}>{concierge}</Text>
          {/* Подпись PMA · PT · KITAS */}
          <Text style={styles.tagline}>{tagline}</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

function wait(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bg: {
    flex: 1,
  },
  bgImage: {
    // Чуть-чуть сдвигаем фокус вверх, чтобы композиция была похожа на инсту
    alignSelf: "stretch",
  },
  textContainer: {
    flex: 1,
    alignItems: "center",
    // текст выше центра, ближе к верхней части экрана
    justifyContent: "flex-start",
    paddingTop: 120, // можно поиграть 100–140, чтобы поймать идеальную позицию
  },
	visa: {
		color: "#FFFFFF",
		fontSize: 78, // БОЛЬШЕ — как в референсе
		fontFamily: "Montserrat-ExtraBold",
		letterSpacing: 6, // больше трекинг для премиальности
		textAlign: "center",
	},
	
	concierge: {
		color: "#FFFFFF",
		fontSize: 38,
		fontFamily: "Montserrat-SemiBold",
		letterSpacing: 5,
		textAlign: "center",
		marginTop: 8,
	},
	
	tagline: {
		color: "#FFFFFF",
		fontSize: 18,
		fontFamily: "Montserrat-Medium",
		letterSpacing: 4,
		textAlign: "center",
		marginTop: 14,
	},
	
});
