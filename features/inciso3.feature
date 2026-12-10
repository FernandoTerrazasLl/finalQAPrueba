@inciso3
Feature: Registro y primer pedido

  Scenario: Crear una cuenta y confirmar su primer pedido
    Given que abro la pantalla de acceso
    When abro el formulario de registro
    And registro a "Ana Prueba" con el alias base "ana.qa", el dominio "correo.test", la contraseña "Tienda123!" y el tipo "Cliente"
    And ingreso con la cuenta recién registrada
    And abro la ficha del producto "PR003"
    And agrego el producto al carrito con cantidad 1
    And abro el carrito de compra
    And continúo para finalizar la compra
    And indico el destinatario "María Prueba", la dirección "Avenida Ficticia 321", las notas "Entregar en recepción", la zona "Villa Aurora" y la franja "tarde"
    And elijo una fecha de entrega a 3 días
    And confirmo el pedido
    Then veo el pedido confirmado con la fecha de entrega seleccionada
