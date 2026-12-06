Feature: Reloj mundial

  @inciso2
  Scenario: Buscar, agregar y eliminar una ciudad
    Given estoy en la pestaña Reloj
    When pulso el botón para agregar una ciudad
    And busco la ciudad "Tokyo"
    And selecciono la ciudad encontrada
    Then la ciudad aparece en el reloj mundial
    When elimino la ciudad del reloj mundial
    Then la ciudad ya no aparece en el reloj mundial
