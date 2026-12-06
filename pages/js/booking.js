
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");

  const phoneInput = document.getElementById("clientPhone");
  const dateInput = document.getElementById("bookingDate");

  // =========================================
  // CONFIGURAÇÃO
  // =========================================

  // Substitua pelo WhatsApp oficial do salão.
  // Formato: código do país + DDD + número.
  // Exemplo: 5511999999999

  const salonWhatsApp = "5511990183502";

  // Impede selecionar datas anteriores a hoje.
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  dateInput.min = localToday;

  // =========================================
  // MÁSCARA DE TELEFONE
  // =========================================

  phoneInput.addEventListener("input", (event) => {
    let value = event.target.value.replace(/\D/g, "");

    value = value.substring(0, 11);

    if (value.length > 10) {
      value = value.replace(
        /^(\d{2})(\d{5})(\d{4})$/,
        "($1) $2-$3"
      );
    } else if (value.length > 6) {
      value = value.replace(
        /^(\d{2})(\d{4})(\d{0,4})$/,
        "($1) $2-$3"
      );
    } else if (value.length > 2) {
      value = value.replace(
        /^(\d{2})(\d{0,5})$/,
        "($1) $2"
      );
    }

    event.target.value = value;
  });

  // =========================================
  // ENVIO PARA WHATSAPP
  // =========================================

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.getElementById("clientName").value.trim();
    const phone = phoneInput.value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const date = dateInput.value;
    const time = document.getElementById("bookingTime").value;
    const service = document.getElementById("bookingService").value;
    const observation = document.getElementById("bookingMessage").value.trim();

    // Validação adicional do telefone.
    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      alert("Por favor, informe um telefone válido com DDD.");
      phoneInput.focus();
      return;
    }

    // Formatação da data.
    const formattedDate = new Date(
      `${date}T12:00:00`
    ).toLocaleDateString("pt-BR");

    // Montagem da mensagem.
    const message = `
✨ *NOVO AGENDAMENTO - VERONICA LINDO* ✨

Olá! Gostaria de solicitar um agendamento.

━━━━━━━━━━━━━━━━━━

👤 *DADOS DO CLIENTE*

*Nome:* ${name}
*Telefone:* ${phone}
*E-mail:* ${email}

━━━━━━━━━━━━━━━━━━

💅 *DETALHES DO AGENDAMENTO*

*Serviço:* ${service}
*Data desejada:* ${formattedDate}
*Horário desejado:* ${time}

━━━━━━━━━━━━━━━━━━

📝 *OBSERVAÇÕES*

${observation || "Nenhuma observação informada."}

━━━━━━━━━━━━━━━━━━

Aguardo a confirmação da disponibilidade. Obrigado(a)! ♡
    `.trim();

    // Codificação da mensagem.
    const encodedMessage = encodeURIComponent(message);

    // Link oficial do WhatsApp.
    const whatsappURL =
      `https://wa.me/${salonWhatsApp}?text=${encodedMessage}`;

    // Abre o WhatsApp em uma nova aba.
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
});
