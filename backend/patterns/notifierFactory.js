class Notifier {
  send(_destino, _mensaje) {
    throw new Error('send() no implementado');
  }
}

class EmailNotifier extends Notifier {
  send(destino, mensaje) {
    console.log(`[email] ${destino}: ${mensaje}`);
  }
}

class SmsNotifier extends Notifier {
  send(destino, mensaje) {
    console.log(`[sms] ${destino}: ${mensaje}`);
  }
}

class ConsoleNotifier extends Notifier {
  send(destino, mensaje) {
    console.log(`[notif] ${mensaje} (-> ${destino})`);
  }
}

function crearNotifier(tipo = 'console') {
  switch (tipo) {
    case 'email':   return new EmailNotifier();
    case 'sms':     return new SmsNotifier();
    case 'console': return new ConsoleNotifier();
    default: throw new Error(`notifier "${tipo}" no soportado`);
  }
}

module.exports = { crearNotifier, Notifier };
