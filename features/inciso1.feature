Feature: Alarma

  @inciso1
  Scenario: Crear, configurar y eliminar una alarma encendida
    Given estoy en la pestaña Alarma
    When creo una alarma a las "07:30 AM"
    And le asigno la etiqueta "Parcial QA"
    And activo la repetición los días "Monday" y "Wednesday"
    Then la alarma aparece encendida en la lista con su etiqueta y días configurados
    When elimino la alarma creada
    Then la alarma creada ya no existe
