// PROYECTOS. Para agregar uno, copia un bloque y cambia sus datos.
// foto (opcional): archivo en assets/img/proyectos/, ej. foto: "led.jpg"
// youtube (opcional): código del video, ej. youtube: "abc123"
// imagen: archivo dentro de assets/img/componentes/ (puede ser una foto tuya .jpg o .png)
const PROYECTOS = [
  {
    id: "serie-paralelo", area: "Eléctrica", titulo: "Circuitos en serie y paralelo", nivel: "Básico",
    resumen: "Mide cómo cambia la corriente según la conexión.",
    materiales: [
      { nombre: "Batería de 9 V", imagen: "bateria.svg" },
      { nombre: "Dos resistencias de 1 kΩ", imagen: "resistencia.svg" },
      { nombre: "Multímetro", imagen: "multimetro.svg" },
      { nombre: "Protoboard y cables", imagen: "protoboard.svg" }
    ],
    funciona: "En serie las resistencias se suman (2 kΩ) y circulan unos 4,5 mA. En paralelo equivalen a 500 Ω y la batería entrega unos 18 mA en total.",
    pasos: [
      "Conecta las dos resistencias una a continuación de la otra, entre los polos de la batería.",
      "Para medir corriente, pon el multímetro en mA e intercálalo en serie. Nunca lo conectes directo entre los polos en ese modo.",
      "Anota la corriente y desconecta la batería.",
      "Ahora conecta cada resistencia entre los dos polos (paralelo) y mide la corriente total.",
      "Compara tus medidas con los valores calculados."
    ]
  },
  {
    id: "conmutacion", area: "Eléctrica", titulo: "Luz de escalera (conmutada)", nivel: "Intermedio",
    resumen: "Enciende y apaga una luz desde dos lugares, a 9 V.",
    materiales: [
      { nombre: "Batería de 9 V", imagen: "bateria.svg" },
      { nombre: "Dos interruptores de 3 terminales", imagen: "interruptor.svg" },
      { nombre: "Resistencia de 470 Ω", imagen: "resistencia.svg" },
      { nombre: "LED", imagen: "led.svg" },
      { nombre: "Cables", imagen: "protoboard.svg" }
    ],
    funciona: "Dos cables viajeros unen los interruptores. La luz enciende cuando ambos eligen el mismo cable; al cambiar cualquiera de los dos, el circuito se abre o se cierra.",
    pasos: [
      "Conecta el positivo al terminal común del primer interruptor.",
      "Une los otros dos terminales del primero con los dos del segundo (cables viajeros).",
      "Del común del segundo interruptor ve a la resistencia, luego al LED (pata larga).",
      "Conecta la pata corta del LED al negativo.",
      "Acciona cada interruptor y anota cuándo enciende."
    ]
  },
  {
    id: "enclavamiento", area: "Eléctrica", titulo: "Arranque y paro con relé", nivel: "Avanzado",
    resumen: "El principio de control de motores, hecho a 9 V con un LED indicador.",
    materiales: [
      { nombre: "Fuente o batería de 9 V", imagen: "bateria.svg" },
      { nombre: "Relé con bobina de 9 V", imagen: "rele.svg" },
      { nombre: "Pulsador de marcha (normalmente abierto)", imagen: "pulsador.svg" },
      { nombre: "Pulsador de paro (normalmente cerrado)", imagen: "pulsador.svg" },
      { nombre: "Diodo 1N4007", imagen: "diodo.svg" },
      { nombre: "LED y resistencia de 470 Ω", imagen: "led.svg" }
    ],
    funciona: "Al pulsar marcha, la bobina se activa y un contacto del relé queda en paralelo con el pulsador. Así sigue energizada al soltarlo. El pulsador de paro corta la alimentación. El diodo absorbe el pico de voltaje de la bobina.",
    pasos: [
      "Con la fuente desconectada, identifica en la hoja de datos la bobina y los contactos COM y NO del relé.",
      "Conecta en serie: positivo, pulsador de paro, pulsador de marcha, bobina y negativo.",
      "Conecta los contactos COM y NO en paralelo con el pulsador de marcha.",
      "Pon el diodo en paralelo con la bobina, con la franja hacia el lado positivo.",
      "Pon la resistencia y el LED en paralelo con la bobina como indicador.",
      "Conecta la fuente y prueba marcha y paro."
    ]
  },
  {
    id: "led", area: "Electrónica", titulo: "Encender un LED", nivel: "Básico",
    resumen: "Tu primer circuito: batería, resistencia y LED.",
    calculadora: "led",
    materiales: [
      { nombre: "Batería de 9 V", imagen: "bateria.svg" },
      { nombre: "Resistencia de 470 Ω", imagen: "resistencia.svg" },
      { nombre: "LED rojo", imagen: "led.svg" },
      { nombre: "Protoboard y cables", imagen: "protoboard.svg" }
    ],
    funciona: "La corriente sale del polo positivo, pasa por la resistencia y el LED, y vuelve al negativo. La resistencia limita la corriente a unos 15 mA para que el LED no se queme.",
    pasos: [
      "Con la batería desconectada, coloca el LED en la protoboard.",
      "Une la resistencia a la pata larga del LED (positivo).",
      "Conecta el otro extremo de la resistencia al positivo de la batería.",
      "Conecta la pata corta del LED al negativo y comprueba que enciende."
    ]
  },
  {
    id: "luz-nocturna", area: "Electrónica", titulo: "Luz nocturna automática", nivel: "Intermedio",
    resumen: "Un LED que se enciende cuando oscurece.",
    materiales: [
      { nombre: "Batería de 9 V", imagen: "bateria.svg" },
      { nombre: "Fotorresistencia (LDR)", imagen: "ldr.svg" },
      { nombre: "Transistor NPN 2N2222", imagen: "transistor.svg" },
      { nombre: "Resistencias de 100 kΩ y 470 Ω", imagen: "resistencia.svg" },
      { nombre: "LED", imagen: "led.svg" },
      { nombre: "Protoboard y cables", imagen: "protoboard.svg" }
    ],
    funciona: "Con luz, la LDR tiene poca resistencia y lleva la base del transistor casi a 0 V: el LED se apaga. En la oscuridad su resistencia sube, la base recibe corriente y el transistor enciende el LED.",
    pasos: [
      "Revisa en la hoja de datos qué patas de tu transistor son colector, base y emisor.",
      "Conecta el positivo a la resistencia de 470 Ω, luego al LED (pata larga) y su pata corta al colector.",
      "Conecta el emisor al negativo.",
      "Conecta la resistencia de 100 kΩ entre el positivo y la base.",
      "Conecta la LDR entre la base y el negativo.",
      "Tapa la LDR para probar. Si no cambia bien, prueba otro valor en lugar de los 100 kΩ."
    ]
  },
  {
    id: "distancia", area: "Electrónica", titulo: "Alarma de distancia con Arduino", nivel: "Avanzado",
    resumen: "Mide distancia con ultrasonido y avisa si algo está cerca.",
    materiales: [
      { nombre: "Placa Arduino Uno", imagen: "arduino.svg" },
      { nombre: "Sensor HC-SR04", imagen: "sensor.svg" },
      { nombre: "LED", imagen: "led.svg" },
      { nombre: "Resistencia de 220 Ω", imagen: "resistencia.svg" },
      { nombre: "Protoboard y cables", imagen: "protoboard.svg" }
    ],
    funciona: "El sensor emite un pulso de ultrasonido y mide cuánto tarda el eco. Con la velocidad del sonido se calcula la distancia; se divide entre 2 porque el sonido va y vuelve.",
    pasos: [
      "Conecta VCC del sensor a 5V y GND a GND.",
      "Conecta Trig al pin 9 y Echo al pin 10.",
      "Conecta el pin 13 a la resistencia de 220 Ω, luego al LED y de ahí a GND.",
      "Copia el código en Arduino IDE y súbelo a la placa.",
      "Abre el Monitor Serie a 9600 y acerca tu mano."
    ],
    codigo: `const int TRIG = 9, ECHO = 10, LED = 13;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long t = pulseIn(ECHO, HIGH, 30000);
  float cm = t * 0.0343 / 2;
  bool cerca = t > 0 && cm < 15;
  digitalWrite(LED, cerca ? HIGH : LOW);

  if (t > 0) Serial.println(cm);
  delay(200);
}`
  }
];
