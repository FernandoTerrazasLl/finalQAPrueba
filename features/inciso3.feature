Feature: Temporizador

  @inciso3
  Scenario: Sumar un minuto a un temporizador activo, pausarlo y eliminarlo
    Given estoy en la pestaña Temporizador
    When configuro el temporizador en 12 segundos
    And inicio el temporizador
    And sumo un minuto mientras el temporizador está corriendo
    And pauso el temporizador
    Then aparece el botón de reanudar y el contador refleja el minuto añadido
    When elimino el temporizador
    Then se muestra la pantalla para configurar un temporizador
