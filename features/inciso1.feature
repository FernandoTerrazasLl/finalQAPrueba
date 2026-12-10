@inciso1
Feature: Inicio de sesión en Tienda QA

  Scenario Outline: Acceder con un cliente de prueba
    Given que abro la pantalla de acceso
    When ingreso con el alias "<alias>" y la contraseña "<clave>"
    Then veo el catálogo de Tienda QA

    Examples:
      | alias  | clave       |
      | cnueva | Tienda123!  |
