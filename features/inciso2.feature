@inciso2
Feature: Pedido con un cliente existente

  Scenario Outline: Comprar y confirmar la entrega
    Given que abro la pantalla de acceso
    When ingreso con el alias "<alias>" y la contraseña "<clave>"
    And abro la ficha del producto "<producto>"
    And agrego el producto al carrito con cantidad <cantidad>
    And abro el carrito de compra
    And continúo para finalizar la compra
    And indico la dirección "<direccion>", la zona "<zona>" y la franja "<franja>"
    And elijo una fecha de entrega a <dias> días
    And confirmo el pedido
    Then veo el pedido confirmado con la fecha de entrega seleccionada

    Examples:
      | alias  | clave      | producto | cantidad | direccion             | zona         | franja | dias |
      | cnueva | Tienda123! | PR002    | 1        | Avenida Ficticia 123  | Villa Aurora | tarde  | 5    |
