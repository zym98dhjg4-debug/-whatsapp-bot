console.log("DK FAMILY BOT iniciado 🔥");

const comandos = {
  ".menu": `🔥 ᴰᴷ┊FAMILY BOT 🔥

📋 COMANDOS DISPONIBLES

👋 .bienvenida
📜 .reglas
❤️ .piropo
🍥 .naruto
📢 .todos
ℹ️ .ayuda

⚔️ ¡DK FAMILY! ⚔️`,

  ".reglas": `📜 REGLAS ᴰᴷ┊FAMILY

1️⃣ Respeto entre todos.
2️⃣ No insultos ni toxicidad.
3️⃣ No spam.
4️⃣ No compartir contenido inapropiado.
5️⃣ Respetar a los administradores.
6️⃣ Divertirse y apoyar al clan. 🔥`,

  ".piropo": `❤️ Piropo del día:

"Si fueras una partida de Free Fire,
no te dejaría escapar ni aunque me quedara sin balas. 😂❤️"`,

  ".bienvenida": `👋🔥 ¡BIENVENIDO/A A ᴰᴷ┊FAMILY!

Disfruta del grupo, respeta a todos
y prepárate para darlo todo en Free Fire. ⚔️🔥`,

  ".ayuda": `🤖 DK FAMILY BOT

Escribe .menu para ver todos mis comandos.`
};

console.log("Comandos cargados:");

for (const comando of Object.keys(comandos)) {
  console.log(comando);
}
