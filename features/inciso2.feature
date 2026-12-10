@inciso2
Feature: Pedido con un cliente existente

  Scenario: Comprar y confirmar la entrega
    Given que abro la pantalla de acceso
    When ingreso con el alias "cnueva" y la contraseña "Tienda123!"
    And abro la ficha del producto "PR002"
    And agrego el producto al carrito con cantidad 1
    And abro el carrito de compra
    And continúo para finalizar la compra
    And indico el destinatario "Luis Prueba", la dirección "Avenida Ficticia 123", las notas "Tocar el timbre al llegar", la zona "Villa Aurora" y la franja "tarde"
    And elijo una fecha de entrega a 5 días
    And confirmo el pedido
    Then veo el pedido confirmado con la fecha de entrega seleccionada
