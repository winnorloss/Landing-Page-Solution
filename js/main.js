var menu = document.querySelector('.menu-principal');
var botonMenu = menu.querySelector('.menu-boton');

function cerrarMenu() {
  menu.classList.remove('abierta');
  botonMenu.setAttribute('aria-expanded', 'false');
}

botonMenu.addEventListener('click', function () {
  var abierta = menu.classList.toggle('abierta');
  botonMenu.setAttribute('aria-expanded', String(abierta));
});

var enlacesMenu = menu.querySelectorAll('.menu-lista a');
for (var em = 0; em < enlacesMenu.length; em++) {
  enlacesMenu[em].addEventListener('click', cerrarMenu);
}

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') {
    return;
  }
  var item = document.activeElement.closest('.menu-item') || menu.querySelector('.menu-item:hover');
  if (item) {
    item.classList.add('cerrado');
    if (item.contains(document.activeElement)) {
      item.querySelector('.menu-enlace').focus();
    }
  }
  cerrarMenu();
});

function prepararItemMenu(item) {
  item.addEventListener('mouseleave', function () {
    item.classList.remove('cerrado');
  });
  item.addEventListener('focusout', function (e) {
    if (!item.contains(e.relatedTarget)) {
      item.classList.remove('cerrado');
    }
  });
}

var itemsDelMenu = menu.querySelectorAll('.menu-item');
for (var im = 0; im < itemsDelMenu.length; im++) {
  prepararItemMenu(itemsDelMenu[im]);
}

var pasosSimulacro = [
  {
    texto: 'Agáchate y cúbrete bajo una mesa firme',
    calma: '«Respira, vas bien. Un paso a la vez.»',
    imagen: '../assets/images/agachate-fondo.png',
    alt: 'Pictograma: persona agachada bajo una mesa'
  },
  {
    texto: 'Aléjate de las ventanas',
    calma: '«Muy bien. Sigue así.»',
    imagen: '../assets/images/alejate-fondo.png',
    alt: 'Pictograma: persona alejándose de una ventana'
  },
  {
    texto: 'Sal del edificio por la escalera',
    calma: '«Ya casi terminas. Sal con calma.»',
    imagen: '../assets/images/sal-fondo.png',
    alt: 'Pictograma: persona bajando una escalera hacia la salida'
  }
];

var panelPasos = document.querySelector('.pasos-simulacro');

if (panelPasos) {
  var tituloPaso = panelPasos.querySelector('h3');
  var barra = panelPasos.querySelector('.progreso');
  var barraRelleno = barra.querySelector('span');
  var imagenPaso = panelPasos.querySelector('.pictograma img');
  var textoPaso = panelPasos.querySelector('.paso-texto strong');
  var fraseCalma = panelPasos.querySelector('.instrucciones p');
  var botonAtras = document.getElementById('boton-atras');
  var botonSiguiente = document.getElementById('boton-siguiente');

  var totalPasos = pasosSimulacro.length;
  var pasoActual = 0;
  var terminado = false;
  var repaso = false;

  function mostrarPaso() {
    var paso = pasosSimulacro[pasoActual];

    var inicioTitulo = '';
    if (repaso) {
      inicioTitulo = 'Repaso · ';
    }
    tituloPaso.textContent = inicioTitulo + 'Paso ' + (pasoActual + 1) + ' de ' + totalPasos;
    textoPaso.textContent = paso.texto;
    fraseCalma.textContent = paso.calma;
    imagenPaso.src = paso.imagen;
    imagenPaso.alt = paso.alt;

    barra.setAttribute('aria-valuenow', pasoActual + 1);
    barraRelleno.style.width = ((pasoActual + 1) / totalPasos) * 100 + '%';

    botonAtras.disabled = pasoActual === 0;

    if (botonAtras.disabled && document.activeElement === botonAtras) {
      botonSiguiente.focus();
    }
    if (pasoActual === totalPasos - 1) {
      botonSiguiente.value = 'Finalizar ✓';
    } else {
      botonSiguiente.value = 'Siguiente ▶';
    }
  }

  function mostrarFinal() {
    terminado = true;
    tituloPaso.textContent = 'Simulacro completado';
    textoPaso.textContent = 'Terminaste los ' + totalPasos + ' pasos.';
    fraseCalma.textContent = '«Lo hiciste muy bien.»';
    botonSiguiente.value = 'Ver otra vez ↺';
    botonAtras.disabled = false;
  }

  botonSiguiente.addEventListener('click', function () {
    if (terminado) {
      terminado = false;
      repaso = true;
      pasoActual = 0;
    } else if (pasoActual < totalPasos - 1) {
      pasoActual = pasoActual + 1;
    } else {
      mostrarFinal();
      return;
    }
    mostrarPaso();
  });

  botonAtras.addEventListener('click', function () {
    if (terminado) {
      terminado = false;
    } else if (pasoActual > 0) {
      pasoActual = pasoActual - 1;
    }
    mostrarPaso();
  });

  window.reiniciarSimulacro = function () {
    terminado = false;
    repaso = false;
    pasoActual = 0;
    mostrarPaso();
  };

  mostrarPaso();
}

var CLAVE_PREFERENCIAS = 'alerta360-preferencias';

var idiomaAviso = 'Español';

var TEXTOS_AVISO = {
  'Español': {
    emisor: 'SIMULACIÓN · Alerta360',
    tipo: 'SISMO',
    gravedad: 'Gravedad: ALTA',
    salir: 'SALIR de forma segura',
    largo: 'Sal del edificio con calma por la escalera y dirígete a la zona segura más cercana.',
    subtitulo: 'Sismo en Lima Centro. Sal con calma.',
    voz: 'es-PE',
    lang: 'es'
  },
  'Quechua': {
    emisor: 'SIMULACIÓN · Alerta360',
    tipo: 'PACHA KUYUY',
    gravedad: 'Sinchi kuyuy',
    salir: 'Allinlla lluqsiy',
    largo: 'Allinlla lluqsiy',
    subtitulo: 'Pacha kuyuy Lima Centropi. Hawkalla lluqsiy.',
    voz: 'es-PE',
    lang: 'qu'
  },
  'Inglés': {
    emisor: 'SIMULATION · Alerta360',
    tipo: 'EARTHQUAKE',
    gravedad: 'Severity: HIGH',
    salir: 'LEAVE safely',
    largo: 'Leave the building calmly by the stairs and go to the nearest safe area.',
    subtitulo: 'Earthquake in Lima Centro. Leave calmly.',
    voz: 'en-US',
    lang: 'en'
  }
};

function textosDelAviso() {
  if (TEXTOS_AVISO[idiomaAviso]) {
    return TEXTOS_AVISO[idiomaAviso];
  }
  return TEXTOS_AVISO['Español'];
}

var PREFERENCIAS_INICIALES = {
  perfil: 'Auditivo',
  vibracion: true,
  luz: true,
  voz: false,
  texto: true,
  tamano: 20,
  contraste: false,
  vistaSimple: false,
  recordatorio: false,
  frasesCalma: true,
  noche: true,
  alarmaLugar: true,
  pocaSenal: true,
  ahorroBateria: false
};

function copiarPreferencias(base, cambios) {
  var copia = {};
  for (var clave in base) {
    copia[clave] = base[clave];
  }
  if (cambios) {
    for (var otra in cambios) {
      copia[otra] = cambios[otra];
    }
  }
  return copia;
}

function leerPreferencias() {
  try {
    var guardado = localStorage.getItem(CLAVE_PREFERENCIAS);
    if (guardado) {
      return copiarPreferencias(PREFERENCIAS_INICIALES, JSON.parse(guardado));
    }
  } catch (error) {

  }
  return copiarPreferencias(PREFERENCIAS_INICIALES);
}

function leerEnVoz(texto, codigoIdioma) {
  if (!('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  var voz = new SpeechSynthesisUtterance(texto);
  voz.lang = codigoIdioma || 'es-PE';
  voz.rate = 0.9;
  window.speechSynthesis.speak(voz);
  return true;
}

function aplicarPreferenciasPagina(pref) {
  document.documentElement.style.setProperty('--tam-letra', (pref.tamano / 20) * 100 + '%');
  document.documentElement.classList.toggle('alto-contraste', pref.contraste);
  document.documentElement.classList.toggle('vista-simple', pref.vistaSimple);
  document.documentElement.classList.toggle('sin-frases-calma', !pref.frasesCalma);
}

var preferenciasGuardadas = leerPreferencias();
aplicarPreferenciasPagina(preferenciasGuardadas);

var perfil = document.getElementById('mi-perfil');

if (perfil) {
  var controles = {
    vibracion: document.getElementById('sw-vibracion'),
    luz: document.getElementById('sw-luz'),
    voz: document.getElementById('sw-voz'),
    texto: document.getElementById('sw-texto'),
    tamano: document.getElementById('tamano-letra'),
    contraste: document.getElementById('sw-contraste'),
    vistaSimple: document.getElementById('sw-vista-simple'),
    recordatorio: document.getElementById('sw-recordatorio'),
    frasesCalma: document.getElementById('sw-frases-calma'),
    noche: document.getElementById('sw-noche'),
    alarmaLugar: document.getElementById('sw-alarma-lugar'),
    pocaSenal: document.getElementById('sw-poca-senal'),
    ahorroBateria: document.getElementById('sw-ahorro')
  };

  for (var claveControl in controles) {
    if (!controles[claveControl]) {
      delete controles[claveControl];
    }
  }

  function marcado(clave) {
    if (controles[clave]) {
      return controles[clave].checked;
    }
    return PREFERENCIAS_INICIALES[clave];
  }

  function poner(clave, valor) {
    if (controles[clave]) {
      controles[clave].checked = valor;
    }
  }

  var botonProbar = perfil.querySelector('.botones input:not(.boton-principal):not(#boton-restablecer)');
  var botonGuardar = perfil.querySelector('.botones .boton-principal');
  var botonRestablecer = document.getElementById('boton-restablecer');

  var vistaPrevia = document.getElementById('vista-previa-simulacro');
  var telefono = vistaPrevia.querySelector('.telefono');
  var instruccionVista = vistaPrevia.querySelector('.vista-previa-salir');
  var botonEscuchar = vistaPrevia.querySelector('.telefono input[type="button"]');
  var situacionesVista = vistaPrevia.querySelector('.vista-situaciones');

  function textoSituaciones(pref) {
    var activas = [];
    if (pref.noche) {
      activas.push('aviso fuerte de noche');
    }
    if (pref.alarmaLugar) {
      activas.push('alarma del lugar');
    }
    if (pref.pocaSenal) {
      activas.push('SMS con poca señal');
    }
    if (pref.ahorroBateria) {
      activas.push('ahorro de batería (solo texto)');
    }
    if (activas.length === 0) {
      return '';
    }
    return 'También activo: ' + activas.join(' · ');
  }

  var mensajeDelPerfil = document.createElement('p');
  mensajeDelPerfil.className = 'mensaje-perfil';
  mensajeDelPerfil.setAttribute('role', 'status');
  perfil.querySelector('.botones').after(mensajeDelPerfil);

  function avisar(texto) {
    mensajeDelPerfil.textContent = texto;
  }

  var CANALES_POR_PERFIL = {
    Auditivo: { vibracion: true, luz: true, voz: false, texto: true },
    Visual: { vibracion: true, luz: false, voz: true, texto: false },
    Cognitivo: { vibracion: true, luz: false, voz: true, texto: true },
    Combinado: { vibracion: true, luz: true, voz: true, texto: true }
  };
  var grupoPerfiles = perfil.querySelector('.perfil-config .tarjetas');
  var tarjetasPerfil = grupoPerfiles.querySelectorAll('.tarjeta');

  grupoPerfiles.setAttribute('role', 'radiogroup');
  grupoPerfiles.setAttribute('aria-label', 'Perfil rápido');

  function nombrePerfil(tarjeta) {
    return tarjeta.querySelector('h3').textContent.trim();
  }

  function marcarPerfil(nombre) {
    for (var i = 0; i < tarjetasPerfil.length; i++) {
      var elegida = nombrePerfil(tarjetasPerfil[i]) === nombre;
      tarjetasPerfil[i].classList.toggle('seleccionada', elegida);
      tarjetasPerfil[i].setAttribute('aria-checked', String(elegida));
      if (elegida) {
        tarjetasPerfil[i].tabIndex = 0;
      } else {
        tarjetasPerfil[i].tabIndex = -1;
      }
    }
  }

  function elegirPerfil(tarjeta) {
    var nombre = nombrePerfil(tarjeta);
    marcarPerfil(nombre);
    var canales = CANALES_POR_PERFIL[nombre];
    for (var canal in canales) {
      controles[canal].checked = canales[canal];
    }
    actualizarVistaPrevia();
    avisar('Perfil ' + nombre + ': se activaron sus canales. Puedes ajustarlos uno por uno.');
  }

  function prepararTarjetaPerfil(tarjeta, posicion) {
    tarjeta.setAttribute('role', 'radio');
    tarjeta.addEventListener('click', function () {
      elegirPerfil(tarjeta);
    });
    tarjeta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        elegirPerfil(tarjeta);
        return;
      }

      var paso = 0;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        paso = 1;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        paso = -1;
      }
      if (paso === 0) {
        return;
      }
      e.preventDefault();
      var vecina = tarjetasPerfil[(posicion + paso + tarjetasPerfil.length) % tarjetasPerfil.length];
      elegirPerfil(vecina);
      vecina.focus();
    });
  }

  for (var tp = 0; tp < tarjetasPerfil.length; tp++) {
    prepararTarjetaPerfil(tarjetasPerfil[tp], tp);
  }

  function leerControles() {
    var nombreElegido = PREFERENCIAS_INICIALES.perfil;
    for (var i = 0; i < tarjetasPerfil.length; i++) {
      if (tarjetasPerfil[i].classList.contains('seleccionada')) {
        nombreElegido = nombrePerfil(tarjetasPerfil[i]);
      }
    }
    return {
      perfil: nombreElegido,
      vibracion: controles.vibracion.checked,
      luz: controles.luz.checked,
      voz: controles.voz.checked,
      texto: controles.texto.checked,
      tamano: Number(controles.tamano.value),
      contraste: controles.contraste.checked,
      vistaSimple: marcado('vistaSimple'),
      recordatorio: marcado('recordatorio'),
      frasesCalma: marcado('frasesCalma'),
      noche: marcado('noche'),
      alarmaLugar: marcado('alarmaLugar'),
      pocaSenal: marcado('pocaSenal'),
      ahorroBateria: marcado('ahorroBateria')
    };
  }

  function ponerControles(pref) {
    marcarPerfil(pref.perfil);
    controles.vibracion.checked = pref.vibracion;
    controles.luz.checked = pref.luz;
    controles.voz.checked = pref.voz;
    controles.texto.checked = pref.texto;
    controles.tamano.value = pref.tamano;
    controles.contraste.checked = pref.contraste;
    poner('vistaSimple', pref.vistaSimple);
    poner('recordatorio', pref.recordatorio);
    poner('frasesCalma', pref.frasesCalma);
    poner('noche', pref.noche);
    poner('alarmaLugar', pref.alarmaLugar);
    poner('pocaSenal', pref.pocaSenal);
    poner('ahorroBateria', pref.ahorroBateria);
  }

  function actualizarVistaPrevia() {
    var pref = leerControles();

    vistaPrevia.style.setProperty('--escala-vista', pref.tamano / preferenciasGuardadas.tamano);
    vistaPrevia.classList.toggle('alto-contraste', pref.contraste);
    var textos = textosDelAviso();
    telefono.lang = textos.lang;
    vistaPrevia.querySelector('.alerta-oficial').textContent = textos.emisor;
    vistaPrevia.querySelector('.datos-alerta h4').textContent = textos.tipo;
    vistaPrevia.querySelector('.datos-alerta p').textContent = textos.gravedad;
    if (pref.texto) {
      instruccionVista.innerHTML = '<strong></strong>';
      instruccionVista.querySelector('strong').textContent = textos.salir;
    } else {
      instruccionVista.textContent = textos.largo;
    }
    controles.tamano.setAttribute('aria-valuetext', pref.tamano + ' píxeles');
    if (situacionesVista) {
      situacionesVista.textContent = textoSituaciones(pref);
    }

    var minimo = Number(controles.tamano.min);
    var maximo = Number(controles.tamano.max);
    controles.tamano.style.setProperty('--relleno', ((pref.tamano - minimo) / (maximo - minimo)) * 100 + '%');
  }

  for (var claveEvento in controles) {
    controles[claveEvento].addEventListener('input', actualizarVistaPrevia);
    controles[claveEvento].addEventListener('change', actualizarVistaPrevia);
  }

  botonEscuchar.addEventListener('click', function () {
    var textos = textosDelAviso();
    var texto = textos.emisor + '. ' + textos.tipo + '. ' + textos.gravedad + '. ' + instruccionVista.textContent;
    if (!leerEnVoz(texto, textos.voz)) {
      avisar('Tu navegador no puede leer el aviso en voz alta.');
    }
  });

  function destellar(retraso) {
    setTimeout(function () {
      telefono.classList.add('destello');
    }, retraso);
    setTimeout(function () {
      telefono.classList.remove('destello');
    }, retraso + 500);
  }

  function probarModoNoche() {
    telefono.classList.add('modo-noche');
    setTimeout(function () {
      telefono.classList.remove('modo-noche');
    }, 3000);
  }

  botonProbar.addEventListener('click', function () {
    var pref = leerControles();
    var probados = [];

    if (pref.ahorroBateria) {
      pref.luz = false;
      pref.voz = false;
      probados.push('ahorro de batería (sin luces ni voz)');
    }
    if (pref.noche) {
      probados.push('aviso de noche con pantalla encendida');
      probarModoNoche();
      if ('vibrate' in navigator) {
        navigator.vibrate([800, 300, 800, 300, 800]);
      }
    }
    if (pref.alarmaLugar) {
      probados.push('detección de la alarma del lugar');
      situacionesVista.textContent = 'Simulación: se escuchó la alarma del lugar. El aviso se activó solo.';
    }
    if (pref.pocaSenal) {
      if (navigator.onLine) {
        probados.push('respaldo por SMS (no hizo falta: hay conexión)');
      } else {
        probados.push('aviso enviado por SMS porque no hay conexión');
      }
    }

    if (pref.vibracion) {
      if ('vibrate' in navigator && navigator.vibrate([400, 200, 400])) {
        probados.push('vibración');
      } else {
        probados.push('vibración (no disponible en este dispositivo)');
      }
    }
    if (pref.luz) {
      probados.push('destellos de luz');
      var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var veces = 3;
      if (sinMovimiento) {
        veces = 1;
      }
      for (var i = 0; i < veces; i++) {
        destellar(i * 1000);
      }
    }
    if (pref.voz) {
      var textosPrueba = textosDelAviso();
      var texto = textosPrueba.emisor + '. ' + textosPrueba.tipo + '. ' + textosPrueba.gravedad + '. ' + instruccionVista.textContent;
      if (leerEnVoz(texto, textosPrueba.voz)) {
        probados.push('voz');
      } else {
        probados.push('voz (no disponible en este navegador)');
      }
    }
    if (pref.texto) {
      probados.push('texto fácil');
    }

    if (probados.length > 0) {
      avisar('Prueba en curso: ' + probados.join(', ') + '. Si te sirve, pulsa Guardar.');
    } else {
      avisar('No elegiste ningún canal. Activa al menos uno para recibir avisos.');
    }
  });

  botonGuardar.addEventListener('click', function () {
    var pref = leerControles();
    preferenciasGuardadas = pref;
    aplicarPreferenciasPagina(pref);
    actualizarVistaPrevia();
    try {
      localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(pref));
      avisar('Preferencias guardadas. Se usarán en tu próxima práctica.');
    } catch (error) {
      avisar('No se pudo guardar en este navegador. Tus cambios solo durarán mientras esta página esté abierta.');
    }
  });

  if (botonRestablecer) {
    botonRestablecer.addEventListener('click', function () {
      if (!window.confirm('¿Quieres volver a la configuración inicial? Se perderán tus preferencias guardadas.')) {
        return;
      }
      try {
        localStorage.removeItem(CLAVE_PREFERENCIAS);
      } catch (error) {

      }
      preferenciasGuardadas = copiarPreferencias(PREFERENCIAS_INICIALES);
      ponerControles(preferenciasGuardadas);
      aplicarPreferenciasPagina(preferenciasGuardadas);
      actualizarVistaPrevia();
      avisar('Se restableció la configuración inicial.');
    });
  }

  ponerControles(preferenciasGuardadas);
  actualizarVistaPrevia();
}

function leerPasoEnVoz() {
  if (!preferenciasGuardadas.voz) {
    return;
  }
  var panel = document.querySelector('.pasos-simulacro');
  leerEnVoz(panel.querySelector('h3').textContent + '. ' + panel.querySelector('.paso-texto').textContent);
}

var botonesPasoVoz = [document.getElementById('boton-siguiente'), document.getElementById('boton-atras')];
for (var bv = 0; bv < botonesPasoVoz.length; bv++) {
  if (botonesPasoVoz[bv]) {
    botonesPasoVoz[bv].addEventListener('click', leerPasoEnVoz);
  }
}

var PASOS_POR_EMERGENCIA = {
  'Sismo': [
    { titulo: '1. Agáchate', texto: 'Baja al piso y protege tu cabeza con los brazos.', video: 'sismo-1',
      consejos: ['Baja al piso apenas sientas el temblor.', 'Protege tu cabeza y cuello con los brazos.', 'No corras mientras tiemble.'] },
    { titulo: '2. Cúbrete', texto: 'Métete bajo una mesa firme o junto a una pared interior.', video: 'sismo-2',
      consejos: ['Métete bajo una mesa firme.', 'Si no hay mesa, ponte junto a una pared interior.', 'Sujeta la pata de la mesa hasta que pare.'] },
    { titulo: '3. Espera y sal', texto: 'Espera a que pare el temblor y sal con calma.', video: 'sismo-3',
      consejos: ['Espera a que el temblor pare por completo.', 'Sal por las escaleras, nunca por el ascensor.', 'Camina con calma a la zona segura.'] }
  ],
  'Incendio': [
    { titulo: '1. Agáchate bajo el humo', texto: 'Avanza agachado: el aire más limpio está cerca del piso.', video: 'incendio-1',
      consejos: ['El humo sube: el aire limpio está abajo.', 'Avanza gateando hacia la salida.', 'Cubre tu nariz y boca con un paño.'] },
    { titulo: '2. Toca la puerta', texto: 'Si está caliente, no la abras y busca otra salida.', video: 'incendio-2',
      consejos: ['Tócala con el dorso de la mano.', 'Si está caliente, no la abras.', 'Busca otra salida o pide ayuda.'] },
    { titulo: '3. Sal y no regreses', texto: 'Usa las escaleras, nunca el ascensor.', video: 'incendio-3',
      consejos: ['Usa las escaleras, nunca el ascensor.', 'No vuelvas por tus cosas.', 'Ya afuera, llama a los bomberos al 116.'] }
  ],
  'Inundación': [
    { titulo: '1. Sube a un lugar alto', texto: 'Ve a un piso alto o a una zona elevada.', video: 'inundacion-1',
      consejos: ['Ve a un piso alto o a una zona elevada.', 'Lleva tu celular y tu ficha de apoyo.', 'Espera las indicaciones de las autoridades.'] },
    { titulo: '2. Corta la luz', texto: 'Apaga la electricidad solo si puedes hacerlo sin mojarte.', video: 'inundacion-2',
      consejos: ['Baja la llave general si está seca.', 'No toques enchufes con las manos mojadas.', 'Si hay agua cerca del tablero, no lo toques.'] },
    { titulo: '3. No cruces el agua', texto: 'No camines ni manejes por calles inundadas.', video: 'inundacion-3',
      consejos: ['Poca agua en movimiento puede arrastrarte.', 'No camines ni manejes por calles inundadas.', 'Espera a que baje el agua.'] }
  ]
};

var preparate = document.getElementById('preparate');

if (preparate) {
  var botonesEmergencia = preparate.querySelectorAll('.selector-emergencia button');
  var tarjetasPaso = preparate.querySelectorAll('.tarjeta-paso');

  for (var tp = 0; tp < tarjetasPaso.length; tp++) {
    var textoVideo = document.createElement('details');
    textoVideo.className = 'texto-video';
    textoVideo.innerHTML = '<summary>Texto del video</summary><ul></ul>';
    tarjetasPaso[tp].appendChild(textoVideo);
  }

  function mostrarEmergencia(emergencia) {
    var pasos = PASOS_POR_EMERGENCIA[emergencia];
    for (var i = 0; i < tarjetasPaso.length; i++) {
      var paso = pasos[i];
      var tarjeta = tarjetasPaso[i];
      tarjeta.querySelector('.paso-titulo').textContent = paso.titulo;
      tarjeta.querySelector('p').textContent = paso.texto;

      var video = tarjeta.querySelector('video');
      if (video) {
        video.pause();
        video.poster = '../assets/videos/' + paso.video + '.jpg';
        video.src = '../assets/videos/' + paso.video + '.mp4';
        video.setAttribute('aria-label', 'Video de 30 segundos sin sonido: ' + paso.titulo);
      }

      var lista = tarjeta.querySelector('.texto-video ul');
      lista.innerHTML = '';
      for (var c = 0; c < paso.consejos.length; c++) {
        var item = document.createElement('li');
        item.textContent = paso.consejos[c];
        lista.appendChild(item);
      }
    }
  }

  for (var be = 0; be < botonesEmergencia.length; be++) {
    botonesEmergencia[be].addEventListener('click', function () {

      for (var i = 0; i < botonesEmergencia.length; i++) {
        botonesEmergencia[i].setAttribute('aria-pressed', botonesEmergencia[i] === this ? 'true' : 'false');
      }
      mostrarEmergencia(this.textContent.trim());
    });
  }

  mostrarEmergencia('Sismo');
}

var ficha = document.getElementById('ficha-apoyo');

if (ficha) {

  var todosLosCampos = [
    { id: 'ficha-nombre', titulo: 'Nombre' },
    { id: 'ficha-comunicacion', titulo: 'Cómo me comunico' },
    { id: 'ficha-condiciones', titulo: 'Indicaciones para quien me ayude' },
    { id: 'ficha-alergias', titulo: 'Alergias' },
    { id: 'ficha-contacto', titulo: 'Persona a quien llamar' }
  ];

  var camposFicha = [];
  for (var cf = 0; cf < todosLosCampos.length; cf++) {
    if (document.getElementById(todosLosCampos[cf].id)) {
      camposFicha.push(todosLosCampos[cf]);
    }
  }

  var botonesFicha = ficha.querySelectorAll('.acciones button');
  var botonGuardarFicha = botonesFicha[0];
  var botonVerVista = botonesFicha[1];
  var interruptorCompartir = ficha.querySelector('.interruptor input');
  var cajaVista = ficha.querySelector('.vista-ayuda');
  var lineasGrises = ficha.querySelector('.lineas-vista');

  var contenidoVista = document.createElement('div');
  contenidoVista.className = 'contenido-vista';
  cajaVista.appendChild(contenidoVista);

  var mensajeFicha = document.createElement('p');
  mensajeFicha.className = 'mensaje-ficha';
  mensajeFicha.setAttribute('role', 'status');
  ficha.querySelector('.acciones').after(mensajeFicha);

  function fichaTieneDatos() {
    for (var i = 0; i < camposFicha.length; i++) {
      var valor = document.getElementById(camposFicha[i].id).value.trim();
      if (valor !== '') {
        return true;
      }
    }
    return false;
  }

  function mostrarVistaPrevia() {
    contenidoVista.innerHTML = '';
    lineasGrises.style.display = 'none';

    for (var i = 0; i < camposFicha.length; i++) {
      var valor = document.getElementById(camposFicha[i].id).value.trim();
      if (valor === '') {
        valor = 'No indicado';
      }

      var parrafo = document.createElement('p');
      var titulo = document.createElement('strong');
      titulo.textContent = camposFicha[i].titulo + ': ';
      parrafo.appendChild(titulo);

      parrafo.appendChild(document.createTextNode(valor));
      contenidoVista.appendChild(parrafo);
    }

    if (!interruptorCompartir.checked) {
      var aviso = document.createElement('p');
      aviso.className = 'aviso-no-compartir';
      aviso.textContent = 'Esta ficha no se compartirá al pedir ayuda.';
      contenidoVista.appendChild(aviso);
    }
  }

  botonVerVista.addEventListener('click', function () {
    if (!fichaTieneDatos()) {
      mensajeFicha.textContent = 'Completa al menos un campo para ver la vista previa.';
      return;
    }
    mostrarVistaPrevia();
    mensajeFicha.textContent = 'Así verá tu ficha la persona que te ayude.';
  });

  botonGuardarFicha.addEventListener('click', function () {
    if (!fichaTieneDatos()) {
      mensajeFicha.textContent = 'Completa al menos un campo antes de guardar.';
      return;
    }

    var datos = { compartir: interruptorCompartir.checked };
    for (var i = 0; i < camposFicha.length; i++) {
      datos[camposFicha[i].id] = document.getElementById(camposFicha[i].id).value.trim();
    }

    try {
      localStorage.setItem('alerta360-ficha', JSON.stringify(datos));
      mostrarVistaPrevia();
      mensajeFicha.textContent = 'Ficha guardada. La verás igual al volver a abrir la página.';
    } catch (error) {
      mensajeFicha.textContent = 'No se pudo guardar en este navegador. Tus datos solo durarán mientras esta página esté abierta.';
    }
  });

  interruptorCompartir.addEventListener('change', function () {
    if (contenidoVista.innerHTML !== '') {
      mostrarVistaPrevia();
    }
  });

  try {
    var guardado = localStorage.getItem('alerta360-ficha');
    if (guardado) {
      var datosGuardados = JSON.parse(guardado);
      for (var j = 0; j < camposFicha.length; j++) {
        if (datosGuardados[camposFicha[j].id]) {
          document.getElementById(camposFicha[j].id).value = datosGuardados[camposFicha[j].id];
        }
      }
      interruptorCompartir.checked = datosGuardados.compartir;
      mostrarVistaPrevia();
    }
  } catch (error) {

  }
}

var mapaZonas = document.getElementById('mapa-zonas');

if (mapaZonas) {

  var zonasSeguras = [
    { nombre: 'Parque de la Exposición', latitud: -12.0617, longitud: -77.0366 },
    { nombre: 'Plaza San Martín', latitud: -12.0517, longitud: -77.0346 },
    { nombre: 'Campo de Marte', latitud: -12.0707, longitud: -77.0437 }
  ];

  var botonesZona = document.querySelectorAll('.opciones-zonas .zona');
  var botonMiUbicacion = document.getElementById('boton-mi-ubicacion');
  var estadoUbicacion = document.getElementById('estado-ubicacion');

  if (!estadoUbicacion) {
    estadoUbicacion = document.createElement('p');
    estadoUbicacion.id = 'estado-ubicacion';
    estadoUbicacion.className = 'mensaje-estado';
    estadoUbicacion.setAttribute('role', 'status');
    document.querySelector('.descripcion-mapa-texto-img').after(estadoUbicacion);
  }

  var enlaceRuta = document.createElement('a');
  enlaceRuta.className = 'boton enlace-ruta';
  enlaceRuta.target = '_blank';
  enlaceRuta.rel = 'noopener';
  enlaceRuta.hidden = true;
  estadoUbicacion.after(enlaceRuta);
  var descripcionMapa = document.querySelector('.descripcion-mapa-texto p');
  var botonesZoom = document.querySelectorAll('.zoom-mapa input');

  var centroMapa = '-12.0612,-77.0380';
  var zoomMapa = 14;
  var conMarcador = false;
  var miUbicacion = null;
  var destinoRuta = null;

  function dibujarMapa(efecto) {
    var parametro = 'll=';
    if (conMarcador) {
      parametro = 'q=';
    }
    var direccion = 'https://maps.google.com/maps?' + parametro + centroMapa +
                    '&z=' + zoomMapa + '&output=embed';

    if (destinoRuta && miUbicacion) {
      direccion = 'https://maps.google.com/maps?saddr=' + miUbicacion.latitud.toFixed(5) + ',' +
                  miUbicacion.longitud.toFixed(5) + '&daddr=' + destinoRuta + '&dirflg=w&output=embed';
    }

    var pendiente = mapaZonas.parentElement.querySelector('iframe.mapa-cargando');
    if (pendiente) {
      pendiente.remove();
    }

    var mapaViejo = mapaZonas;
    var mapaNuevo = mapaViejo.cloneNode(false);
    mapaNuevo.removeAttribute('id');

    mapaNuevo.classList.remove('mapa-acercando', 'mapa-alejando');
    mapaNuevo.classList.add('mapa-cargando');
    mapaNuevo.src = direccion;
    mapaViejo.after(mapaNuevo);

    if (efecto === 'acercar') {
      mapaViejo.classList.add('mapa-acercando');
    } else if (efecto === 'alejar') {
      mapaViejo.classList.add('mapa-alejando');
    }

    var cambiado = false;
    function mostrarNuevo() {
      if (cambiado || !mapaNuevo.isConnected) {
        return;
      }
      cambiado = true;
      mapaNuevo.title = mapaViejo.title;
      mapaNuevo.classList.remove('mapa-cargando');
      mapaNuevo.id = 'mapa-zonas';
      mapaViejo.removeAttribute('id');
      mapaZonas = mapaNuevo;
      setTimeout(function () { mapaViejo.remove(); }, 450);
    }
    mapaNuevo.addEventListener('load', mostrarNuevo);
    setTimeout(mostrarNuevo, 4000);
  }

  function distanciaEnMetros(lat1, lon1, lat2, lon2) {
    var radioTierra = 6371000;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLon = (lon2 - lon1) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(radioTierra * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function textoDistancia(metros) {
    if (metros < 1000) {
      return metros + ' m';
    }
    return (metros / 1000).toFixed(1) + ' km';
  }

  function mostrarZona(indice) {
    var zona = zonasSeguras[indice];

    for (var i = 0; i < botonesZona.length; i++) {
      botonesZona[i].setAttribute('aria-pressed', i === indice ? 'true' : 'false');
    }

    if (miUbicacion) {
      trazarRuta(zona);
      return;
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(function (posicion) {
        guardarUbicacion(posicion);
        trazarRuta(zona);
      }, function (error) {
        ubicacionNoDisponible(error);
      }, { enableHighAccuracy: true, timeout: 15000 });
    }

    destinoRuta = null;
    enlaceRuta.hidden = true;
    centroMapa = zona.latitud + ',' + zona.longitud;
    zoomMapa = 17;
    conMarcador = true;
    dibujarMapa();

    mapaZonas.title = 'Mapa con la zona segura: ' + zona.nombre;
    var texto = 'El mapa muestra la zona segura ' + zona.nombre + ', punto de encuentro.';
    if (miUbicacion) {
      var metros = distanciaEnMetros(miUbicacion.latitud, miUbicacion.longitud, zona.latitud, zona.longitud);
      texto = texto + ' Está a ' + textoDistancia(metros) + ' de ti.';
    }
    descripcionMapa.textContent = texto + ' Sigue la ruta paso a paso para llegar.';
    estadoUbicacion.textContent = 'Mostrando ' + zona.nombre + '. Para ver la ruta desde donde estás, ' +
                                  'permite usar tu ubicación (solo se envía a Google Maps para dibujar el mapa).';
  }

  function trazarRuta(zona) {
    destinoRuta = zona.latitud + ',' + zona.longitud;
    dibujarMapa();

    var metros = distanciaEnMetros(miUbicacion.latitud, miUbicacion.longitud, zona.latitud, zona.longitud);
    var minutos = Math.max(1, Math.round(metros / 80));

    mapaZonas.title = 'Mapa con la ruta a pie desde tu ubicación hasta ' + zona.nombre;
    descripcionMapa.textContent = 'El mapa muestra la ruta a pie desde tu ubicación hasta ' + zona.nombre +
      ', punto de encuentro. Está a unos ' + textoDistancia(metros) + ' en línea recta (unos ' +
      minutos + ' min caminando). Sigue la ruta paso a paso y las referencias cercanas.';
    estadoUbicacion.textContent = 'Ruta hasta ' + zona.nombre + ' lista.';

    enlaceRuta.href = 'https://www.google.com/maps/dir/?api=1&origin=' + miUbicacion.latitud.toFixed(5) + ',' +
                      miUbicacion.longitud.toFixed(5) + '&destination=' + destinoRuta + '&travelmode=walking';
    enlaceRuta.textContent = 'Abrir la ruta a ' + zona.nombre + ' en Google Maps';
    enlaceRuta.hidden = false;
  }

  for (var z = 0; z < botonesZona.length && z < zonasSeguras.length; z++) {
    botonesZona[z].setAttribute('data-zona', z);
    botonesZona[z].addEventListener('click', function () {
      mostrarZona(Number(this.getAttribute('data-zona')));
    });
  }

  function guardarUbicacion(posicion) {
    miUbicacion = {
      latitud: posicion.coords.latitude,
      longitud: posicion.coords.longitude
    };
    for (var i = 0; i < zonasSeguras.length && i < botonesZona.length; i++) {
      var metros = distanciaEnMetros(miUbicacion.latitud, miUbicacion.longitud,
                                     zonasSeguras[i].latitud, zonasSeguras[i].longitud);
      botonesZona[i].querySelector('.zona-texto span').textContent =
        textoDistancia(metros) + ' · Punto de encuentro';
    }
  }

  function ubicacionEncontrada(posicion) {
    guardarUbicacion(posicion);
    var precision = Math.round(posicion.coords.accuracy);

    destinoRuta = null;
    enlaceRuta.hidden = true;
    centroMapa = miUbicacion.latitud.toFixed(5) + ',' + miUbicacion.longitud.toFixed(5);
    zoomMapa = 17;
    conMarcador = true;
    dibujarMapa();

    var masCercana = 0;
    var menorDistancia = Infinity;
    for (var i = 0; i < zonasSeguras.length && i < botonesZona.length; i++) {
      var metros = distanciaEnMetros(miUbicacion.latitud, miUbicacion.longitud,
                                     zonasSeguras[i].latitud, zonasSeguras[i].longitud);
      if (metros < menorDistancia) {
        menorDistancia = metros;
        masCercana = i;
      }
    }
    for (var j = 0; j < botonesZona.length; j++) {
      botonesZona[j].setAttribute('aria-pressed', 'false');
    }

    mapaZonas.title = 'Mapa con tu ubicación actual';
    estadoUbicacion.textContent = 'Mostrando tu ubicación (precisión de unos ' + precision + ' m). ' +
      'La zona más cercana es ' + zonasSeguras[masCercana].nombre + ', a ' +
      textoDistancia(menorDistancia) + '. Tócala en la lista para ver la ruta.';
    descripcionMapa.textContent = 'El mapa está centrado en tu ubicación actual. ' +
      'Toca una zona de la lista para ver dónde está.';
    if (botonMiUbicacion) {
      botonMiUbicacion.value = '📍 Actualizar mi ubicación';
    }
  }

  function ubicacionNoDisponible(error) {
    if (error.code === 1) {
      estadoUbicacion.textContent = 'No diste permiso para usar tu ubicación. ' +
                                    'Toca una zona de la lista para verla en el mapa.';
    } else {
      estadoUbicacion.textContent = 'No se pudo encontrar tu ubicación. ' +
                                    'Toca una zona de la lista para verla en el mapa.';
    }
  }

  function pedirUbicacion() {
    if (!('geolocation' in navigator)) {
      estadoUbicacion.textContent = 'Este navegador no puede mostrar tu ubicación.';
      return;
    }
    estadoUbicacion.textContent = 'Buscando tu ubicación…';
    navigator.geolocation.getCurrentPosition(ubicacionEncontrada, ubicacionNoDisponible, {
      enableHighAccuracy: true,
      timeout: 15000
    });
  }

  if (botonMiUbicacion) {
    botonMiUbicacion.addEventListener('click', pedirUbicacion);
  }

  if (botonesZoom.length >= 2) {
    botonesZoom[0].addEventListener('click', function () {
      if (zoomMapa < 20) {
        zoomMapa = zoomMapa + 1;
        dibujarMapa('acercar');
      }
    });
    botonesZoom[1].addEventListener('click', function () {
      if (zoomMapa > 3) {
        zoomMapa = zoomMapa - 1;
        dibujarMapa('alejar');
      }
    });
  }

  if (botonesZoom.length >= 3) {
    botonesZoom[2].addEventListener('click', function () {
      destinoRuta = null;
      enlaceRuta.hidden = true;
      centroMapa = '-12.0612,-77.0380';
      zoomMapa = 14;
      conMarcador = false;
      for (var i = 0; i < botonesZona.length; i++) {
        botonesZona[i].setAttribute('aria-pressed', 'false');
      }
      dibujarMapa('alejar');
      mapaZonas.title = 'Mapa general de Lima Centro';
      descripcionMapa.textContent = 'El mapa muestra Lima Centro, donde están las 3 zonas seguras. ' +
                                    'Toca una zona de la lista para ver su marcador.';
      estadoUbicacion.textContent = 'Mapa restablecido a la vista inicial.';
    });
  }

  var campoBusqueda = document.querySelector('.barra-direccion');
  var botonBuscar = document.querySelector('.boton-busqueda input');

  function buscarDireccion() {
    var texto = campoBusqueda.value.trim();
    if (texto === '') {
      estadoUbicacion.textContent = 'Escribe un distrito o una dirección para buscar.';
      campoBusqueda.focus();
      return;
    }
    destinoRuta = null;
    enlaceRuta.hidden = true;
    centroMapa = encodeURIComponent(texto + ', Lima, Perú');
    zoomMapa = 15;
    conMarcador = true;
    dibujarMapa();
    for (var i = 0; i < botonesZona.length; i++) {
      botonesZona[i].setAttribute('aria-pressed', 'false');
    }
    mapaZonas.title = 'Mapa con el resultado de búsqueda: ' + texto;
    estadoUbicacion.textContent = 'Mostrando «' + texto + '» en el mapa.';
    descripcionMapa.textContent = 'El mapa muestra el lugar que buscaste: ' + texto +
                                  '. Toca una zona de la lista para ver la zona segura.';
  }

  botonBuscar.addEventListener('click', buscarDireccion);
  campoBusqueda.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
      buscarDireccion();
    }
  });

  var botonesRuta = document.querySelectorAll('.opciones-pasos input[type="button"]');
  var avisoBloqueo = document.querySelector('.ruta-alternativa p');
  var referencias = document.querySelector('.referencias p');
  var llegada = document.querySelector('.confirmacion-llegada');
  var botonEscucharRuta = document.querySelector('.escuchar-ruta button');
  var botonRutaAlternativa = document.querySelector('.acciones-ruta .opciones-zonas input');

  var rutaPrincipal = [
    '1. Avanza 50 m al norte (vibración: avanzar)',
    '2. Gira a la izquierda en la esquina',
    '3. Camina 100 m hasta el parque'
  ];
  var rutaAlterna = [
    '1. Regresa 20 m y sal por la puerta lateral',
    '2. Avanza 80 m al este por la vereda ancha',
    '3. Gira a la derecha y camina 120 m hasta el parque'
  ];
  var usandoAlternativa = false;

  function ponerRuta(pasos) {
    for (var i = 0; i < botonesRuta.length; i++) {
      botonesRuta[i].value = pasos[i];
      botonesRuta[i].setAttribute('aria-pressed', 'false');
    }
    llegada.hidden = true;
  }

  for (var r = 0; r < botonesRuta.length; r++) {
    botonesRuta[r].setAttribute('aria-pressed', 'false');
    botonesRuta[r].addEventListener('click', function () {
      var hecho = this.getAttribute('aria-pressed') === 'true';
      this.setAttribute('aria-pressed', hecho ? 'false' : 'true');

      if (!hecho && this.value.indexOf('vibración') !== -1 && 'vibrate' in navigator) {
        navigator.vibrate([300, 150, 300]);
      }

      var completos = 0;
      for (var i = 0; i < botonesRuta.length; i++) {
        if (botonesRuta[i].getAttribute('aria-pressed') === 'true') {
          completos = completos + 1;
        }
      }
      llegada.hidden = completos < botonesRuta.length;
      if (completos === botonesRuta.length) {
        estadoUbicacion.textContent = 'Llegaste al lugar seguro. Quédate ahí y espera indicaciones.';
      } else {
        estadoUbicacion.textContent = 'Pasos completados: ' + completos + ' de ' + botonesRuta.length + '.';
      }
    });
  }
  llegada.hidden = true;
  llegada.setAttribute('role', 'status');

  botonEscucharRuta.addEventListener('click', function () {
    var texto = 'Ruta a la zona segura. ';
    for (var i = 0; i < botonesRuta.length; i++) {
      texto = texto + botonesRuta[i].value + '. ';
    }
    texto = texto + referencias.textContent;
    if (!leerEnVoz(texto)) {
      estadoUbicacion.textContent = 'Tu navegador no puede leer la ruta en voz alta.';
    }
  });

  botonRutaAlternativa.addEventListener('click', function () {
    usandoAlternativa = !usandoAlternativa;
    if (usandoAlternativa) {
      ponerRuta(rutaAlterna);
      botonRutaAlternativa.value = 'Ruta principal';
      avisoBloqueo.textContent = '✓ Mostrando ruta alternativa (evita el camino bloqueado)';
      estadoUbicacion.textContent = 'Se cambió a la ruta alternativa.';
    } else {
      ponerRuta(rutaPrincipal);
      botonRutaAlternativa.value = 'Ruta alternativa';
      avisoBloqueo.textContent = '⚠ Camino bloqueado → ver ruta alternativa';
      estadoUbicacion.textContent = 'Se volvió a la ruta principal.';
    }
  });

  descripcionMapa.textContent = 'El mapa muestra Lima Centro, donde están las 3 zonas seguras. ' +
                                'Toca una zona de la lista para ver su marcador.';

}

function crearMensaje(despuesDe, clase) {
  var mensaje = document.createElement('p');
  mensaje.className = 'mensaje-estado ' + (clase || '');
  mensaje.setAttribute('role', 'status');
  despuesDe.after(mensaje);
  return mensaje;
}

function horaActual() {
  var ahora = new Date();
  var horas = ahora.getHours();
  var minutos = ahora.getMinutes();
  if (horas < 10) {
    horas = '0' + horas;
  }
  if (minutos < 10) {
    minutos = '0' + minutos;
  }
  return horas + ':' + minutos;
}

function guardarDato(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    return false;
  }
}
function leerDato(clave) {
  try {
    var texto = localStorage.getItem(clave);
    if (texto) {
      return JSON.parse(texto);
    }
  } catch (error) {  }
  return null;
}

var instrucciones = document.getElementById('instrucciones-sin-conexion');

if (instrucciones) {

  var pasosInstrucciones = {
    'Sismo': [
      { texto: '1. Agáchate y cúbrete', imagen: 'agachate-fondo.png', alt: 'Pictograma: persona agachada bajo una mesa' },
      { texto: '2. Aléjate de las ventanas', imagen: 'alejate-fondo.png', alt: 'Pictograma: persona alejándose de una ventana' },
      { texto: '3. Sal cuando pase el temblor', imagen: 'sal-fondo.png', alt: 'Pictograma: persona saliendo del edificio' }
    ],
    'Incendio': [
      { texto: '1. Agáchate bajo el humo', imagen: 'agachate-humo-fondo.png', alt: 'Pictograma: persona gateando por debajo del humo' },
      { texto: '2. Toca la puerta antes de abrir', imagen: 'toca-puerta-fondo.png', alt: 'Pictograma: persona tocando una puerta caliente con la mano' },
      { texto: '3. Sal y no regreses', imagen: 'sal-no-regreses-fondo.png', alt: 'Pictograma: persona alejándose del fuego' }
    ],
    'Inundación': [
      { texto: '1. Sube a un lugar alto', imagen: 'sube-alto-fondo.png', alt: 'Pictograma: persona arriba de una escalera, lejos del agua' },
      { texto: '2. Corta la luz si puedes', imagen: 'corta-luz-fondo.png', alt: 'Pictograma: tablero eléctrico con la palanca bajada' },
      { texto: '3. No cruces el agua', imagen: 'no-cruza-agua-fondo.png', alt: 'Pictograma: prohibido cruzar el agua' }
    ]
  };
  var botonesInstr = instrucciones.querySelectorAll('.selector-emergencia button');
  var tarjetasInstr = instrucciones.querySelectorAll('.tarjeta-paso');
  instrucciones.querySelector('.tarjetas-pasos').setAttribute('aria-live', 'polite');

  for (var bi = 0; bi < botonesInstr.length; bi++) {
    botonesInstr[bi].addEventListener('click', function () {
      var emergencia = this.textContent.trim();
      for (var i = 0; i < botonesInstr.length; i++) {
        botonesInstr[i].setAttribute('aria-pressed', botonesInstr[i] === this ? 'true' : 'false');
      }
      for (var j = 0; j < tarjetasInstr.length; j++) {
        var paso = pasosInstrucciones[emergencia][j];
        var imagen = tarjetasInstr[j].querySelector('img');
        tarjetasInstr[j].querySelector('.paso-texto').textContent = paso.texto;
        imagen.src = '../assets/images/' + paso.imagen;
        imagen.alt = paso.alt;
      }
    });
  }
}

var botonYaVi = document.querySelector('#vista-previa-simulacro input[value="Ya vi el aviso"]');

if (botonYaVi) {
  botonYaVi.addEventListener('click', function () {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    var mensajePerfil = document.querySelector('.mensaje-perfil');
    if (mensajePerfil) {
      mensajePerfil.textContent = 'Aviso confirmado a las ' + horaActual() + '. Se detuvo la lectura en voz alta.';
    }
  });
}

var avisos = document.getElementById('avisos-accesibles');

if (avisos) {

  var pantallaFrase = document.createElement('dialog');
  pantallaFrase.className = 'pantalla-frase';
  pantallaFrase.innerHTML =
    '<p class="frase-grande"></p>' +
    '<textarea class="frase-escribir" aria-label="Escribe aquí tu mensaje" rows="3"></textarea>' +
    '<button type="button" class="boton-principal">Cerrar</button>';
  document.body.appendChild(pantallaFrase);

  var fraseGrande = pantallaFrase.querySelector('.frase-grande');
  var campoEscribir = pantallaFrase.querySelector('.frase-escribir');
  pantallaFrase.querySelector('button').addEventListener('click', function () {
    pantallaFrase.close();
  });

  var contenedorFrases = avisos.querySelector('.frases');
  var campoFraseNueva = document.getElementById('texto-frase');
  var botonAgregarFrase = document.getElementById('boton-agregar-frase');

  contenedorFrases.addEventListener('click', function (evento) {
    var boton = evento.target.closest('button');
    if (!boton) {
      return;
    }

    if (boton.classList.contains('quitar-frase')) {
      boton.parentElement.remove();
      guardarFrasesPropias();
      mensajeAvisos.textContent = 'Frase quitada.';
      return;
    }
    fraseGrande.textContent = boton.textContent.trim();

    campoEscribir.hidden = boton.textContent.indexOf('Escríbeme') === -1;
    campoEscribir.value = '';
    pantallaFrase.showModal();
  });

  function crearFrasePropia(texto) {
    var caja = document.createElement('div');
    caja.className = 'frase-propia';
    var boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = texto;
    var quitar = document.createElement('button');
    quitar.type = 'button';
    quitar.className = 'quitar-frase';
    quitar.textContent = '✕';
    quitar.setAttribute('aria-label', 'Quitar la frase: ' + texto);
    caja.appendChild(boton);
    caja.appendChild(quitar);
    contenedorFrases.appendChild(caja);
  }

  function guardarFrasesPropias() {
    var propias = contenedorFrases.querySelectorAll('.frase-propia > button:first-child');
    var textos = [];
    for (var i = 0; i < propias.length; i++) {
      textos.push(propias[i].textContent);
    }
    guardarDato('alerta360-frases', textos);
  }

  if (botonAgregarFrase && campoFraseNueva) {
    botonAgregarFrase.addEventListener('click', function () {
      var texto = campoFraseNueva.value.trim();
      if (texto === '') {
        mensajeAvisos.textContent = 'Escribe la frase que quieres agregar.';
        campoFraseNueva.focus();
        return;
      }
      if (contenedorFrases.querySelectorAll('.frase-propia').length >= 6) {
        mensajeAvisos.textContent = 'Puedes tener hasta 6 frases propias.';
        return;
      }
      crearFrasePropia(texto);
      guardarFrasesPropias();
      campoFraseNueva.value = '';
      mensajeAvisos.textContent = 'Frase agregada: «' + texto + '».';
    });
    campoFraseNueva.addEventListener('keydown', function (evento) {
      if (evento.key === 'Enter') {
        botonAgregarFrase.click();
      }
    });
  }

  var interruptoresAviso = avisos.querySelectorAll('.preferencias input[type="checkbox"]');
  var cajaVideo = avisos.querySelector('.medio-aviso .caja-video');
  var subtitulos = avisos.querySelector('.subtitulos');
  var selectIdioma = document.getElementById('pref-idioma');
  var selectVoz = document.getElementById('pref-voz');
  var selectVelocidad = document.getElementById('pref-velocidad');
  var botonesAvisos = avisos.querySelectorAll('.acciones button');
  var botonMuestra = botonesAvisos[0];
  var botonGuardarAvisos = botonesAvisos[1];
  var mensajeAvisos = crearMensaje(avisos.querySelector('.acciones'));

  function aplicarMedios() {
    cajaVideo.hidden = !interruptoresAviso[0].checked;
    subtitulos.hidden = !interruptoresAviso[1].checked;
  }
  interruptoresAviso[0].addEventListener('change', aplicarMedios);
  interruptoresAviso[1].addEventListener('change', aplicarMedios);

  function aplicarIdioma() {
    idiomaAviso = selectIdioma.value;
    var textos = textosDelAviso();
    subtitulos.innerHTML = '<strong>Subtítulos:</strong> ';
    var fraseSubtitulo = document.createElement('span');
    fraseSubtitulo.lang = textos.lang;
    fraseSubtitulo.textContent = '«' + textos.subtitulo + '»';
    subtitulos.appendChild(fraseSubtitulo);
    if (typeof actualizarVistaPrevia === 'function') {
      actualizarVistaPrevia();
    }
  }
  selectIdioma.addEventListener('change', aplicarIdioma);

  botonMuestra.addEventListener('click', function () {
    if (!('speechSynthesis' in window)) {
      mensajeAvisos.textContent = 'Tu navegador no puede leer avisos en voz alta.';
      return;
    }
    var idioma = selectIdioma.value;
    var texto = TEXTOS_AVISO[idioma].subtitulo;
    var codigo = TEXTOS_AVISO[idioma].voz;

    var lectura = new SpeechSynthesisUtterance(texto);
    lectura.lang = codigo;
    lectura.rate = 1;
    if (selectVelocidad.value.indexOf('0,75') !== -1) {
      lectura.rate = 0.75;
    } else if (selectVelocidad.value.indexOf('1,25') !== -1) {
      lectura.rate = 1.25;
    }
    lectura.pitch = selectVoz.value.indexOf('Masculina') !== -1 ? 0.8 : 1.2;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(lectura);

    if (idioma === 'Quechua') {
      mensajeAvisos.textContent = 'El navegador no tiene voz en quechua: la muestra se lee en español.';
    } else {
      mensajeAvisos.textContent = 'Reproduciendo muestra: ' + selectVoz.value.replace('Voz: ', 'voz ').toLowerCase() +
                                  ', ' + selectVelocidad.value.replace('Velocidad: ', 'velocidad ') + '.';
    }
  });

  botonGuardarAvisos.addEventListener('click', function () {
    var datos = {
      video: interruptoresAviso[0].checked,
      subtitulos: interruptoresAviso[1].checked,
      idioma: selectIdioma.value,
      voz: selectVoz.value,
      velocidad: selectVelocidad.value
    };
    if (guardarDato('alerta360-avisos', datos)) {
      mensajeAvisos.textContent = 'Preferencias de avisos guardadas.';
    } else {
      mensajeAvisos.textContent = 'No se pudo guardar en este navegador. Los cambios durarán mientras la página esté abierta.';
    }
  });

  var avisosGuardados = leerDato('alerta360-avisos');
  if (avisosGuardados) {
    interruptoresAviso[0].checked = avisosGuardados.video;
    interruptoresAviso[1].checked = avisosGuardados.subtitulos;
    selectIdioma.value = avisosGuardados.idioma;
    selectVoz.value = avisosGuardados.voz;
    selectVelocidad.value = avisosGuardados.velocidad;

    if (selectVelocidad.value === '') {
      selectVelocidad.selectedIndex = 1;
    }
  }
  aplicarMedios();
  aplicarIdioma();

  var frasesGuardadas = leerDato('alerta360-frases');
  if (frasesGuardadas) {
    for (var fg = 0; fg < frasesGuardadas.length; fg++) {
      crearFrasePropia(frasesGuardadas[fg]);
    }
  }
}

var botonLista = document.querySelector('.lista-instrucciones input');
var botonIniciar = document.querySelector('.botones-simulacro .boton-principal');
var botonAjustar = document.querySelector('.botones-simulacro input:not(.boton-principal)');

if (botonLista && botonIniciar && botonAjustar) {

  var listaCompleta = document.createElement('ol');
  listaCompleta.className = 'lista-completa';
  listaCompleta.id = 'lista-completa-simulacro';
  listaCompleta.hidden = true;
  for (var lc = 0; lc < pasosSimulacro.length; lc++) {
    var itemLista = document.createElement('li');
    itemLista.textContent = pasosSimulacro[lc].texto;
    listaCompleta.appendChild(itemLista);
  }
  botonLista.after(listaCompleta);
  botonLista.setAttribute('aria-expanded', 'false');
  botonLista.setAttribute('aria-controls', 'lista-completa-simulacro');

  botonLista.addEventListener('click', function () {
    listaCompleta.hidden = !listaCompleta.hidden;
    botonLista.setAttribute('aria-expanded', listaCompleta.hidden ? 'false' : 'true');
    botonLista.value = listaCompleta.hidden ? 'Abrir lista completa' : 'Cerrar lista';
  });

  var resultado = document.querySelector('.simulacro-resultado p');
  var panelSimulacro = document.querySelector('.pasos-simulacro');
  var inicioSimulacro = null;
  var temporizador = null;

  function reiniciarRecordatorio() {
    clearTimeout(temporizador);

    if (inicioSimulacro === null || !leerPreferencias().recordatorio) {
      return;
    }
    temporizador = setTimeout(function () {
      var texto = panelSimulacro.querySelector('.paso-texto').textContent;
      var instruccion = panelSimulacro.querySelector('.paso-texto strong');
      instruccion.textContent = texto;
      leerEnVoz('Recuerda: ' + texto);
      reiniciarRecordatorio();
    }, 30000);
  }

  var avisoInicio = document.createElement('dialog');
  avisoInicio.className = 'pantalla-frase aviso-inicio';
  avisoInicio.setAttribute('aria-labelledby', 'titulo-aviso-inicio');
  avisoInicio.innerHTML =
    '<h2 id="titulo-aviso-inicio">Esto es un ejercicio</h2>' +
    '<p>No es una emergencia real. Nadie será avisado y no se usa tu ubicación.</p>' +
    '<p>Avanza a tu ritmo con «Siguiente». Puedes salir cuando quieras.</p>' +
    '<div class="aviso-inicio-botones">' +
    '<button type="button" class="boton-principal">Empezar</button>' +
    '<button type="button">Cancelar</button>' +
    '</div>';
  document.body.appendChild(avisoInicio);
  var botonesAvisoInicio = avisoInicio.querySelectorAll('button');

  function empezarSimulacro() {
    avisoInicio.close();
    window.reiniciarSimulacro();
    inicioSimulacro = Date.now();
    resultado.textContent = 'Simulacro en curso…';
    panelSimulacro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.getElementById('boton-siguiente').focus();
    reiniciarRecordatorio();
  }

  botonesAvisoInicio[0].addEventListener('click', empezarSimulacro);
  botonesAvisoInicio[1].addEventListener('click', function () {
    avisoInicio.close();
    botonIniciar.focus();
  });

  botonIniciar.addEventListener('click', function () {
    avisoInicio.showModal();
    botonesAvisoInicio[0].focus();
  });

  var botonEscucharPaso = document.getElementById('boton-escuchar-paso');
  if (botonEscucharPaso) {
    botonEscucharPaso.addEventListener('click', function () {
      var titulo = panelSimulacro.querySelector('h3').textContent;
      var texto = panelSimulacro.querySelector('.paso-texto').textContent;
      if (!leerEnVoz('Simulación. ' + titulo + '. ' + texto)) {
        resultado.textContent = 'Tu navegador no puede leer el paso en voz alta.';
      }
    });
  }

  document.getElementById('boton-siguiente').addEventListener('click', function () {
    reiniciarRecordatorio();
    if (inicioSimulacro !== null && panelSimulacro.querySelector('h3').textContent === 'Simulacro completado') {
      clearTimeout(temporizador);
      var segundos = Math.round((Date.now() - inicioSimulacro) / 1000);
      var pref = leerPreferencias();
      var canales = [];
      if (pref.vibracion) { canales.push('vibración'); }
      if (pref.luz) { canales.push('luces'); }
      if (pref.voz) { canales.push('voz'); }
      if (pref.texto) { canales.push('texto'); }
      resultado.textContent = 'Tu tiempo: ' + segundos + (segundos === 1 ? ' segundo' : ' segundos') +
                             ' · Canales: ' + canales.join(', ');
      inicioSimulacro = null;
    }
  });
  document.getElementById('boton-atras').addEventListener('click', reiniciarRecordatorio);

  botonAjustar.addEventListener('click', function () {
    var perfilSeccion = document.getElementById('mi-perfil');
    perfilSeccion.scrollIntoView({ behavior: 'smooth' });
    var primeraOpcion = perfilSeccion.querySelector('.tarjeta[tabindex="0"]');
    if (primeraOpcion) {
      primeraOpcion.focus({ preventScroll: true });
    }
  });
}

var seccionContactos = document.getElementById('contactos');

if (seccionContactos) {
  var listaContactos = seccionContactos.querySelector('.lista-contactos');
  var mensajeContactos = document.getElementById('msg-contactos');
  var campoNombre = document.getElementById('nombre-contacto');
  var campoCelular = document.getElementById('celular-contacto');
  var campoRelacion = document.getElementById('relacion-contacto');
  var botonInvitar = seccionContactos.querySelector('.enviar-contacto input');
  var botonGuardarContactos = seccionContactos.querySelector('.guardar-contactos input');
  var casillaUbicacion = document.getElementById('compartir-ubicacion');

  function leerContactos() {
    var filas = listaContactos.querySelectorAll('.fila.contacto');
    var contactos = [];
    for (var i = 0; i < filas.length; i++) {
      var datos = filas[i].querySelectorAll('p');
      contactos.push({
        nombre: datos[0].textContent.trim(),
        relacion: datos[1].textContent.trim(),
        estado: datos[2].textContent.trim()
      });
    }
    return contactos;
  }

  var encabezadoContactos = listaContactos.querySelector('.fila.encabezado');
  var avisoSinContactos = listaContactos.querySelector('.contactos-vacio');

  function actualizarListaVacia() {
    var hayContactos = leerContactos().length > 0;
    encabezadoContactos.hidden = !hayContactos;
    avisoSinContactos.hidden = hayContactos;
    if (typeof actualizarFamiliares === 'function') {
      actualizarFamiliares();
    }
    if (typeof actualizarFinContactos === 'function') {
      actualizarFinContactos();
    }
  }

  function crearFilaContacto(contacto) {
    var fila = document.createElement('div');
    fila.className = 'fila contacto';

    var nombre = document.createElement('p');
    var negrita = document.createElement('strong');
    negrita.textContent = contacto.nombre;
    nombre.appendChild(negrita);

    var relacion = document.createElement('p');
    relacion.textContent = contacto.relacion;

    var estado = document.createElement('p');
    var insignia = document.createElement('span');
    insignia.className = contacto.estado === 'Aceptó' ? 'insignia' : 'insignia pendiente';
    insignia.textContent = contacto.estado;
    estado.appendChild(insignia);

    var acciones = document.createElement('div');
    acciones.className = 'acciones-contacto';
    if (contacto.estado !== 'Aceptó') {
      var reenviar = document.createElement('input');
      reenviar.type = 'button';
      reenviar.className = 'accion';
      reenviar.value = 'Reenviar';
      reenviar.setAttribute('aria-label', 'Reenviar invitación a ' + contacto.nombre);
      acciones.appendChild(reenviar);
    }
    var quitar = document.createElement('input');
    quitar.type = 'button';
    quitar.className = 'accion';
    quitar.value = 'Quitar';
    quitar.setAttribute('aria-label', 'Quitar a ' + contacto.nombre);
    acciones.appendChild(quitar);

    fila.appendChild(nombre);
    fila.appendChild(relacion);
    fila.appendChild(estado);
    fila.appendChild(acciones);
    return fila;
  }

  listaContactos.addEventListener('click', function (evento) {
    var boton = evento.target;
    if (!boton.classList.contains('accion')) {
      return;
    }
    var fila = boton.closest('.fila');
    var nombre = fila.querySelector('strong').textContent;

    if (boton.value === 'Quitar') {
      if (window.confirm('¿Quitar a ' + nombre + ' de tus contactos de confianza?')) {
        fila.remove();
        actualizarListaVacia();
        mensajeContactos.textContent = nombre + ' ya no está en tus contactos. Pulsa «Guardar cambios» para confirmarlo.';
        campoNombre.focus();
      }
    } else {
      mensajeContactos.textContent = 'Invitación reenviada a ' + nombre + ' a las ' + horaActual() + '.';
    }
  });

  botonInvitar.addEventListener('click', function () {
    var nombre = campoNombre.value.trim();
    var celular = campoCelular.value.trim();
    var relacion = campoRelacion.value.trim();

    if (nombre === '') {
      mensajeContactos.textContent = 'Escribe el nombre del contacto.';
      campoNombre.focus();
      return;
    }

    var esCelularValido = /^9\d{8}$/.test(celular.replace(/\s/g, ''));
    var esCorreoValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(celular);
    if (!esCelularValido && !esCorreoValido) {
      mensajeContactos.textContent = 'Escribe un celular de 9 dígitos (ej. 987 654 321) o un correo válido.';
      campoCelular.focus();
      return;
    }
    if (leerContactos().length >= 5) {
      mensajeContactos.textContent = 'Ya tienes 5 contactos, el máximo. Quita uno para agregar otro.';
      return;
    }

    listaContactos.appendChild(crearFilaContacto({
      nombre: nombre,
      relacion: relacion === '' ? 'Sin indicar' : relacion,
      estado: 'Pendiente'
    }));
    actualizarListaVacia();
    mensajeContactos.textContent = 'Invitación enviada a ' + nombre + '. Aparecerá como «Aceptó» cuando responda.';
    campoNombre.value = '';
    campoCelular.value = '';
    campoRelacion.value = '';
  });

  botonGuardarContactos.addEventListener('click', function () {
    var datos = { contactos: leerContactos(), compartirUbicacion: casillaUbicacion.checked };
    if (guardarDato('alerta360-contactos', datos)) {
      mensajeContactos.textContent = 'Cambios guardados: ' + datos.contactos.length + ' contacto(s).';
    } else {
      mensajeContactos.textContent = 'No se pudo guardar en este navegador.';
    }
  });

  var contactosGuardados = leerDato('alerta360-contactos');
  if (contactosGuardados) {
    var filasViejas = listaContactos.querySelectorAll('.fila.contacto');
    for (var fv = 0; fv < filasViejas.length; fv++) {
      filasViejas[fv].remove();
    }
    for (var cg = 0; cg < contactosGuardados.contactos.length; cg++) {
      listaContactos.appendChild(crearFilaContacto(contactosGuardados.contactos[cg]));
    }
    casillaUbicacion.checked = contactosGuardados.compartirUbicacion;
  }
  actualizarListaVacia();
}

var pedirAyuda = document.getElementById('pedir-ayuda');

if (pedirAyuda) {
  var botonesAyuda = pedirAyuda.querySelectorAll('.tipo-ayuda button');
  var textoTipo = pedirAyuda.querySelector('.tipoayuda');
  var textoUbicacionAyuda = pedirAyuda.querySelector('.ubicacion');
  var textoFicha = pedirAyuda.querySelector('.ficha');
  var estadoAyuda = pedirAyuda.querySelector('.estado-mensaje');
  var botonCancelar = pedirAyuda.querySelector('.cancelar-boton');
  var solicitudActiva = false;
  var solicitudPendiente = null;

  estadoAyuda.setAttribute('role', 'status');
  estadoAyuda.textContent = 'Estado: elige el tipo de ayuda que necesitas.';

  function mostrarFichaEnAyuda() {
    var ficha = leerDato('alerta360-ficha');
    textoFicha.textContent = '';
    if (!ficha) {
      textoFicha.appendChild(document.createTextNode('Mi ficha de apoyo: vacía. '));
      var enlaceFicha = document.createElement('a');
      enlaceFicha.href = '#ficha-apoyo';
      enlaceFicha.textContent = 'Complétala aquí';
      textoFicha.appendChild(enlaceFicha);
      return;
    }
    if (!ficha.compartir) {
      textoFicha.textContent = 'Mi ficha de apoyo: no se enviará (desactivaste «Compartir mi ficha»).';
      return;
    }
    var partesFicha = [];
    if (ficha['ficha-nombre']) {
      partesFicha.push('Nombre: ' + ficha['ficha-nombre']);
    }
    if (ficha['ficha-comunicacion']) {
      partesFicha.push('Me comunico: ' + ficha['ficha-comunicacion']);
    }
    if (ficha['ficha-alergias']) {
      partesFicha.push('Alergias: ' + ficha['ficha-alergias']);
    }
    if (ficha['ficha-contacto']) {
      partesFicha.push('Llamar a: ' + ficha['ficha-contacto']);
    }
    textoFicha.textContent = 'Mi ficha de apoyo: ' + partesFicha.join(' · ');
  }
  mostrarFichaEnAyuda();

  var casillaUbicacionAyuda = document.getElementById('compartir-ubicacion');
  function mostrarUbicacionEnAyuda() {
    if (casillaUbicacionAyuda && casillaUbicacionAyuda.checked) {
      textoUbicacionAyuda.textContent = 'Ubicación aproximada: la de tu dispositivo';
    } else {
      textoUbicacionAyuda.textContent = 'Ubicación: no se compartirá (actívala en Contactos › Privacidad)';
    }
  }
  mostrarUbicacionEnAyuda();
  if (casillaUbicacionAyuda) {
    casillaUbicacionAyuda.addEventListener('change', mostrarUbicacionEnAyuda);
  }

  var botonGuardarFichaAyuda = document.querySelector('.ficha-formulario .boton-principal');
  if (botonGuardarFichaAyuda) {
    botonGuardarFichaAyuda.addEventListener('click', mostrarFichaEnAyuda);
  }
  var interruptorFichaAyuda = document.querySelector('.ficha-lateral input[type="checkbox"]');
  if (interruptorFichaAyuda) {
    interruptorFichaAyuda.addEventListener('change', mostrarFichaEnAyuda);
  }

  function enviarSolicitud(tipo) {
    solicitudActiva = true;
    if (navigator.onLine) {
      solicitudPendiente = null;
      estadoAyuda.innerHTML = 'Estado: Solicitud de ' + tipo + ' enviada a las ' + horaActual() +
                              '<br>Ayuda en camino (simulación)';
    } else {
      solicitudPendiente = tipo;
      estadoAyuda.innerHTML = 'Estado: Sin conexión<br>La solicitud se guardó y se enviará al volver la señal';
    }
  }

  for (var ba = 0; ba < botonesAyuda.length; ba++) {
    botonesAyuda[ba].addEventListener('click', function () {
      var tipo = this.textContent.trim().toLowerCase();
      for (var i = 0; i < botonesAyuda.length; i++) {
        botonesAyuda[i].setAttribute('aria-pressed', botonesAyuda[i] === this ? 'true' : 'false');
      }
      textoTipo.textContent = 'Tipo de ayuda: ' + tipo.charAt(0).toUpperCase() + tipo.slice(1);
      mostrarFichaEnAyuda();
      mostrarUbicacionEnAyuda();
      enviarSolicitud(tipo);
    });
  }

  window.addEventListener('online', function () {
    if (solicitudPendiente) {
      enviarSolicitud(solicitudPendiente);
    }
  });

  botonCancelar.addEventListener('click', function () {
    if (!solicitudActiva) {
      estadoAyuda.textContent = 'Estado: no hay ninguna solicitud activa.';
      return;
    }
    if (window.confirm('¿Cancelar la solicitud de ayuda?')) {
      solicitudActiva = false;
      solicitudPendiente = null;
      for (var i = 0; i < botonesAyuda.length; i++) {
        botonesAyuda[i].setAttribute('aria-pressed', 'false');
      }
      estadoAyuda.textContent = 'Estado: solicitud cancelada a las ' + horaActual() + '.';
    }
  });
}

function actualizarFamiliares() {
  var columna = document.querySelector('#familiares .columna-izquierda');
  if (!columna) {
    return;
  }
  var filasAntiguas = columna.querySelectorAll('.fila-estado.persona');
  for (var i = 0; i < filasAntiguas.length; i++) {
    filasAntiguas[i].remove();
  }
  var contactos = document.querySelectorAll('#contactos .fila.contacto');
  for (var j = 0; j < contactos.length; j++) {
    var datos = contactos[j].querySelectorAll('p');
    var pendiente = datos[2].textContent.trim() !== 'Aceptó';

    var fila = document.createElement('div');
    fila.className = 'fila-estado persona persona-dos';

    var nombre = document.createElement('p');
    nombre.textContent = datos[0].textContent.trim();
    var recibida = document.createElement('p');
    recibida.textContent = pendiente ? '—' : 'Esperando';
    var estado = document.createElement('div');
    estado.className = 'estado';
    var textoEstado = document.createElement('p');
    textoEstado.textContent = pendiente ? 'INVITACIÓN PENDIENTE' : 'SIN RESPUESTA';
    estado.appendChild(textoEstado);
    var zona = document.createElement('div');
    zona.className = 'zona-afectada';
    var textoZona = document.createElement('p');
    textoZona.textContent = 'No compartida';
    zona.appendChild(textoZona);

    fila.appendChild(nombre);
    fila.appendChild(recibida);
    fila.appendChild(estado);
    fila.appendChild(zona);
    columna.appendChild(fila);
  }
  columna.querySelector('.encabezado-estado').hidden = contactos.length === 0;
  columna.querySelector('.familiares-vacio').hidden = contactos.length > 0;
}

var botonesFamilia = document.querySelectorAll('#enviar-frase input[type="button"]');

if (botonesFamilia.length > 0) {
  var cronologia = document.querySelector('.cronologia ul');
  cronologia.setAttribute('aria-live', 'polite');
  var mensajeFamilia = crearMensaje(document.querySelector('#enviar-frase h2'));

  for (var bfa = 0; bfa < botonesFamilia.length; bfa++) {
    botonesFamilia[bfa].addEventListener('click', function () {
      var cantidad = document.querySelectorAll('#contactos .fila.contacto').length;
      if (cantidad === 0) {
        mensajeFamilia.textContent = 'Primero agrega contactos de confianza para poder enviarles una frase.';
        return;
      }
      var frase = this.value;
      var item = document.createElement('li');
      item.textContent = horaActual() + ' · Enviaste: «' + frase + '»';
      cronologia.appendChild(item);
      mensajeFamilia.textContent = 'Frase enviada a ' + cantidad + ' contacto(s): «' + frase + '».';
    });
  }
}
actualizarFamiliares();

var misLugares = document.getElementById('mis-lugares');

if (misLugares) {
  var listaLugares = misLugares.querySelector('.opciones-lugares');
  var botonAgregarLugar = misLugares.querySelector('.boton-agregar');
  var botonGuardarLugares = misLugares.querySelector('.agregar-lugares');
  var mensajeLugares = crearMensaje(misLugares.querySelector('.boton-agregar-lugares'));

  function datosDeLugar(lugar) {
    return {
      nombre: lugar.querySelector('h3'),
      direccion: lugar.querySelector('h3 + p'),
      escenario: lugar.querySelector('.escenario-lugar')
    };
  }

  function ponerEscenario(lugar, escenario) {
    var partes = datosDeLugar(lugar);
    if (!partes.escenario) {
      partes.escenario = document.createElement('p');
      partes.escenario.className = 'escenario-lugar';
      partes.direccion.after(partes.escenario);
    }
    partes.escenario.textContent = 'Escenario de ejemplo: ' + escenario;
  }
  function escenarioDe(lugar) {
    var partes = datosDeLugar(lugar);
    return partes.escenario ? partes.escenario.textContent.replace('Escenario de ejemplo: ', '') : 'Sismo';
  }
  var avisoSinLugares = misLugares.querySelector('.lugares-vacio');

  function actualizarLugaresVacio() {
    avisoSinLugares.hidden = listaLugares.children.length > 0;
  }

  listaLugares.addEventListener('click', function (evento) {
    var boton = evento.target;
    if (boton.classList.contains('quitar-lugar')) {
      var lugarQuitar = boton.closest('.opciones-lugares > div');
      var nombreQuitar = lugarQuitar.querySelector('h3').textContent;
      if (window.confirm('¿Quitar «' + nombreQuitar + '» de tus lugares?')) {
        lugarQuitar.remove();
        actualizarLugaresVacio();
        mensajeLugares.textContent = nombreQuitar + ' se quitó. Pulsa «Guardar» para confirmarlo.';
        botonAgregarLugar.focus();
      }
      return;
    }
    if (!boton.classList.contains('editar')) {
      return;
    }
    var lugar = boton.closest('.opciones-lugares > div');
    var partes = datosDeLugar(lugar);

    if (boton.value === 'Editar') {
      var campoN = document.createElement('input');
      campoN.type = 'text';
      campoN.className = 'campo-lugar';
      campoN.value = partes.nombre.textContent;
      campoN.setAttribute('aria-label', 'Nombre del lugar');

      var campoD = document.createElement('input');
      campoD.type = 'text';
      campoD.className = 'campo-lugar';
      campoD.value = partes.direccion.textContent;
      campoD.setAttribute('aria-label', 'Dirección y zona');

      var campoE = document.createElement('select');
      campoE.className = 'campo-lugar';
      campoE.setAttribute('aria-label', 'Escenario de ejemplo');
      campoE.innerHTML = '<option>Sismo</option><option>Incendio</option><option>Inundación</option>';
      campoE.value = escenarioDe(lugar);

      partes.nombre.hidden = true;
      partes.direccion.hidden = true;
      partes.escenario.hidden = true;
      partes.direccion.after(campoE);
      partes.direccion.after(campoD);
      partes.direccion.after(campoN);
      boton.value = 'Listo';
      campoN.focus();
    } else {
      var campos = lugar.querySelectorAll('.campo-lugar');
      if (campos[0].value.trim() === '') {
        mensajeLugares.textContent = 'El lugar necesita un nombre.';
        campos[0].focus();
        return;
      }
      partes.nombre.textContent = campos[0].value.trim();
      partes.direccion.textContent = campos[1].value.trim() === '' ? 'Sin dirección' : campos[1].value.trim();
      ponerEscenario(lugar, campos[2].value);
      campos[0].remove();
      campos[1].remove();
      campos[2].remove();
      partes.nombre.hidden = false;
      partes.direccion.hidden = false;
      partes.escenario.hidden = false;
      boton.value = 'Editar';
      mensajeLugares.textContent = 'Lugar actualizado: ' + partes.nombre.textContent + '. Pulsa «Guardar» para conservarlo.';
      boton.focus();
    }
  });

  function crearLugar(nombre, direccion) {
    var lugar = document.createElement('div');
    lugar.className = 'ubicacion1';
    lugar.innerHTML =
      '<div class="icono"><img src="../assets/icons/ubicacion.png" alt=""></div>' +
      '<div class="lugar-ubicacion1"><h3 class="nombre-ubicacion1"></h3><p class="descripcion-ubicacion1"></p></div>' +
      '<div class="editar-ubicacion1"><input type="button" class="editar" value="Editar">' +
      '<input type="button" class="editar quitar-lugar" value="Quitar"></div>';
    lugar.querySelector('h3').textContent = nombre;
    lugar.querySelector('.quitar-lugar').setAttribute('aria-label', 'Quitar ' + nombre);
    lugar.querySelector('p').textContent = direccion;
    return lugar;
  }

  botonAgregarLugar.addEventListener('click', function () {
    if (listaLugares.children.length >= 5) {
      mensajeLugares.textContent = 'Puedes tener hasta 5 lugares.';
      return;
    }
    var nuevo = crearLugar('Nuevo lugar', 'Escribe la dirección');
    listaLugares.appendChild(nuevo);
    ponerEscenario(nuevo, 'Sismo');
    actualizarLugaresVacio();
    nuevo.querySelector('.editar').click();
  });

  botonGuardarLugares.addEventListener('click', function () {
    if (listaLugares.querySelector('.campo-lugar')) {
      mensajeLugares.textContent = 'Termina de editar (pulsa «Listo») antes de guardar.';
      return;
    }
    var lugares = [];
    for (var i = 0; i < listaLugares.children.length; i++) {
      var partes = datosDeLugar(listaLugares.children[i]);
      lugares.push({ nombre: partes.nombre.textContent, direccion: partes.direccion.textContent,
                     escenario: escenarioDe(listaLugares.children[i]) });
    }
    var datos = {
      lugares: lugares,
      zonaActual: document.getElementById('aviso-zona-actual').checked,
      lugaresGuardados: document.getElementById('aviso-lugares-guardados').checked
    };
    if (guardarDato('alerta360-lugares', datos)) {
      mensajeLugares.textContent = 'Lugares guardados (' + lugares.length + ').';
    } else {
      mensajeLugares.textContent = 'No se pudo guardar en este navegador.';
    }
  });

  var lugaresGuardados = leerDato('alerta360-lugares');
  if (lugaresGuardados) {
    listaLugares.innerHTML = '';
    for (var lg = 0; lg < lugaresGuardados.lugares.length; lg++) {
      var lugarGuardado = crearLugar(lugaresGuardados.lugares[lg].nombre, lugaresGuardados.lugares[lg].direccion);
      listaLugares.appendChild(lugarGuardado);
      ponerEscenario(lugarGuardado, lugaresGuardados.lugares[lg].escenario || 'Sismo');
    }
    document.getElementById('aviso-zona-actual').checked = lugaresGuardados.zonaActual;
    document.getElementById('aviso-lugares-guardados').checked = lugaresGuardados.lugaresGuardados;
  }
  actualizarLugaresVacio();
}

function actualizarFinContactos() {
  var caja = document.querySelector('.contactos-informados');
  if (!caja) {
    return;
  }
  var titulo = caja.querySelector('h3');
  var texto = caja.querySelector('p');
  var total = document.querySelectorAll('#contactos .fila.contacto').length;
  if (total === 0) {
    titulo.textContent = 'Aún no tienes contactos de confianza';
    texto.textContent = '';
    var enlace = document.createElement('a');
    enlace.href = '#contactos';
    enlace.textContent = 'Agrégalos aquí';
    texto.appendChild(enlace);
    texto.appendChild(document.createTextNode(' para que sepan que estás bien.'));
  } else {
    titulo.textContent = 'Se avisará a ' + total + ' contacto(s)';
    texto.textContent = 'Al pulsar «Entendido», sabrán que estás a salvo.';
  }
}
actualizarFinContactos();

var botonEntendido = document.querySelector('.boton-entendido');

if (botonEntendido) {
  var mensajeFin = crearMensaje(botonEntendido);

  botonEntendido.addEventListener('click', function () {
    var casillas = document.querySelectorAll('#fin-emergencia .item-volver input');
    var faltan = 0;
    for (var i = 0; i < casillas.length; i++) {
      if (!casillas[i].checked) {
        faltan = faltan + 1;
      }
    }
    if (faltan > 0) {
      mensajeFin.textContent = 'Te faltan ' + faltan + ' punto(s) de la lista «Antes de volver». Revísalos con calma.';
      return;
    }
    var totalContactos = document.querySelectorAll('#contactos .fila.contacto').length;
    if (totalContactos > 0) {
      mensajeFin.textContent = 'Listo. Vuelve con calma. Se avisó a ' + totalContactos + ' contacto(s) que estás bien (simulación).';
    } else {
      mensajeFin.textContent = 'Listo. Vuelve con calma.';
    }
    botonEntendido.value = '✓ Entendido';
  });
}

var seccionesMenu = [];
var itemsMenu = document.querySelectorAll('.menu-item');
var hijosMain = document.getElementById('contenido').children;

for (var i = 0; i < hijosMain.length; i++) {
  if (hijosMain[i].id) {
    seccionesMenu.push(hijosMain[i]);
  }
}

function itemDeSeccion(seccion) {
  for (var i = 0; i < itemsMenu.length; i++) {
    var enlaces = itemsMenu[i].querySelectorAll('a');
    for (var j = 0; j < enlaces.length; j++) {
      var destino = document.getElementById(enlaces[j].getAttribute('href').replace('#', ''));
      if (destino && (destino === seccion || seccion.contains(destino))) {
        return itemsMenu[i];
      }
    }
  }
  return null;
}

function marcarSeccionActual() {
  var actual = seccionesMenu[0];
  for (var i = 0; i < seccionesMenu.length; i++) {
    if (seccionesMenu[i].getBoundingClientRect().top <= 140) {
      actual = seccionesMenu[i];
    }
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    actual = seccionesMenu[seccionesMenu.length - 1];
  }
  var itemActivo = itemDeSeccion(actual);
  for (var j = 0; j < itemsMenu.length; j++) {
    if (itemsMenu[j] === itemActivo) {
      itemsMenu[j].classList.add('activo');
    } else {
      itemsMenu[j].classList.remove('activo');
    }
  }
}

window.addEventListener('scroll', marcarSeccionActual);
window.addEventListener('resize', marcarSeccionActual);
marcarSeccionActual();

var bloquesAnimados = document.querySelectorAll(
  '.tarjeta, .panel-perfil, #vista-previa-simulacro, .medio-aviso, .comunicar-sin-hablar, ' +
  '.vista-ayuda, .bloque-indeci, .pasos-simulacro, .lista-instrucciones, .consejo, .recordatorio, ' +
  '.opciones-zonas .zona, .descripcion-mapa-texto-img, .lista-contactos, .agregar-contacto, .privacidad, ' +
  '.cuadro1, .cuadro2, .envio-solicitud, .estado-solicitud, .columna-izquierda, .cronologia, .indicaciones, ' +
  '.ubicacion1, .ubicacion2, .ubicacion3, .derecha, .item-volver, .contactos-informados'
);

function mostrarBloque(bloque) {
  bloque.classList.add('visible');
}

if ('IntersectionObserver' in window) {
  var observadorBloques = new IntersectionObserver(function (entradas) {
    for (var i = 0; i < entradas.length; i++) {
      if (entradas[i].isIntersecting) {
        mostrarBloque(entradas[i].target);
        observadorBloques.unobserve(entradas[i].target);
      }
    }
  }, { rootMargin: '0px 0px -40px 0px' });

  for (var b = 0; b < bloquesAnimados.length; b++) {
    var hermanos = bloquesAnimados[b].parentElement.children;
    var posicion = 0;
    for (var h = 0; h < hermanos.length; h++) {
      if (hermanos[h] === bloquesAnimados[b]) {
        posicion = h;
      }
    }
    bloquesAnimados[b].style.animationDelay = (posicion % 4) * 80 + 'ms';
    bloquesAnimados[b].classList.add('aparecer');
    observadorBloques.observe(bloquesAnimados[b]);
  }
}

function animarDeNuevo(elemento) {
  if (!elemento) {
    return;
  }
  elemento.classList.remove('cambio-suave');
  void elemento.offsetWidth;
  elemento.classList.add('cambio-suave');
}

var botonesPaso = document.querySelectorAll('#boton-siguiente, #boton-atras');
for (var p = 0; p < botonesPaso.length; p++) {
  botonesPaso[p].addEventListener('click', function () {
    animarDeNuevo(document.querySelector('.pasos-simulacro .paso-contenido'));
  });
}

var selectores = document.querySelectorAll('.selector-emergencia');
for (var s = 0; s < selectores.length; s++) {
  selectores[s].addEventListener('click', function (evento) {
    if (evento.target.tagName !== 'BUTTON') {
      return;
    }
    var pasos = this.parentElement.querySelectorAll('.tarjetas-pasos .tarjeta-paso');
    for (var t = 0; t < pasos.length; t++) {
      pasos[t].style.animationDelay = t * 80 + 'ms';
      animarDeNuevo(pasos[t]);
    }
  });
}

var botonBorrarDatos = document.getElementById('boton-borrar-datos');

if (botonBorrarDatos) {
  botonBorrarDatos.addEventListener('click', function () {
    if (!window.confirm('¿Borrar todos tus datos de este navegador? Se quitarán tus preferencias, ficha, contactos, lugares y frases.')) {
      return;
    }
    try {
      var claves = [];
      for (var i = 0; i < localStorage.length; i++) {
        if (localStorage.key(i).indexOf('alerta360') === 0) {
          claves.push(localStorage.key(i));
        }
      }
      for (var j = 0; j < claves.length; j++) {
        localStorage.removeItem(claves[j]);
      }
    } catch (error) {

    }
    window.location.hash = '#mi-perfil';
    window.location.reload();
  });
}