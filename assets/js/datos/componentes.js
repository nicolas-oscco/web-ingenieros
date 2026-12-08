// Para agregar una pieza, copia una línea. La imagen va en assets/img/componentes/
const COMPONENTES = [
  { nombre: "Resistencia", imagen: "resistencia.svg", funcion: "Se opone al paso de la corriente y la limita. Se mide en ohmios (Ω).", ojo: "No tiene polaridad. Sus bandas de color indican el valor." },
  { nombre: "LED", imagen: "led.svg", funcion: "Emite luz cuando la corriente pasa en un solo sentido.", ojo: "La pata larga suele ser el positivo. Úsalo con una resistencia." },
  { nombre: "Condensador", imagen: "condensador.svg", funcion: "Almacena carga y la libera. Sirve para filtrar y temporizar.", ojo: "Los electrolíticos tienen polaridad: no los conectes al revés." },
  { nombre: "Diodo", imagen: "diodo.svg", funcion: "Deja pasar la corriente en un solo sentido. Protege y rectifica.", ojo: "La franja marca el cátodo (lado negativo)." },
  { nombre: "Transistor NPN", imagen: "transistor.svg", funcion: "Con una corriente pequeña en la base controla una mayor. Funciona como interruptor o amplificador.", ojo: "El orden de las patas cambia según el modelo: revisa la hoja de datos." },
  { nombre: "Pulsador", imagen: "pulsador.svg", funcion: "Cierra el circuito mientras lo presionas (en el tipo normalmente abierto).", ojo: "En los de 4 patas, algunas ya están unidas entre sí por dentro." },
  { nombre: "Fotorresistencia (LDR)", imagen: "ldr.svg", funcion: "Su resistencia baja cuando recibe más luz.", ojo: "No tiene polaridad." },
  { nombre: "Protoboard", imagen: "protoboard.svg", funcion: "Permite armar circuitos de prueba sin soldar.", ojo: "Los huecos están unidos por dentro en grupos." },
  { nombre: "Batería", imagen: "bateria.svg", funcion: "Entrega el voltaje que mueve la corriente del circuito.", ojo: "Nunca unas directamente sus dos polos." },
  { nombre: "Arduino Uno", imagen: "arduino.svg", funcion: "Placa programable que lee sensores y controla salidas.", ojo: "Sus pines entregan poca corriente: no conectes motores directamente." },
  { nombre: "Sensor HC-SR04", imagen: "sensor.svg", funcion: "Mide distancia con ultrasonido.", ojo: "Trabaja con 5 V." },
  { nombre: "Multímetro", imagen: "multimetro.svg", funcion: "Mide voltaje, corriente y resistencia.", ojo: "Elige el modo y las entradas correctas antes de conectar." },
  { nombre: "Interruptor conmutador", imagen: "interruptor.svg", funcion: "Envía la corriente del terminal común a una de dos salidas.", ojo: "Identifica el terminal común antes de cablear." },
  { nombre: "Relé", imagen: "rele.svg", funcion: "Una bobina acciona contactos para controlar otro circuito.", ojo: "Pon un diodo en la bobina cuando la alimentes con corriente continua." }
];
