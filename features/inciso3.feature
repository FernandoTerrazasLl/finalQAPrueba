@inciso3
Feature: Registro y primer pedido

  Scenario Outline: Crear una cuenta y confirmar su primer pedido
    Given que abro la pantalla de acceso
    When abro el formulario de registro
    And registro a "<nombre>" con el alias base "<alias>", el dominio "<dominio>", la contraseña "<clave>" y el tipo "<tipo>"
    And ingreso con la cuenta recién registrada
    And abro la ficha del producto "<producto>"
    And agrego el producto al carrito con cantidad <cantidad>
    And abro el carrito de compra
    And continúo para finalizar la compra
    And indico la dirección "<direccion>", la zona "<zona>" y la franja "<franja>"
    And elijo una fecha de entrega a <dias> días
    And confirmo el pedido
    Then veo el pedido confirmado con la fecha de entrega seleccionada

    Examples:
      | nombre    | alias    | dominio      | clave      | tipo    | producto | cantidad | direccion            | zona         | franja | dias |
      | Ana Prueba | ana.qa  | correo.test  | Tienda123! | Cliente | PR003    | 1        | Avenida Ficticia 321 | Villa Aurora | tarde  | 3    |
