@inciso1
Feature: Inicio de sesión en Tienda QA

  Scenario: Acceder con un cliente de prueba
    Given que abro la pantalla de acceso
    When ingreso con el alias "cnueva" y la contraseña "Tienda123!"
    Then veo el catálogo de Tienda QA
