Feature: OrangeHRM

    Background: Login en la pagina de OrangeHRM
        Given lanzo mi navegador y navego a la pagina de OrangeHRM
        When ingreso mi usuario "Admin" y mi contraseña "admin123"
        And hago clic en el botón de login 

    @demo
    Scenario: Registrar un nuevo empleado
        Given me encuentro en el Dashboard
        When hago clic en el módulo de PIM
        And hago clic en el botón de añadir empleado
        And ingreso mi nombre "Miguel"
        And ingreso mi segundo nombre "Alejandro"
        And ingreso mi apellido "Dueñas"
        And activo el boton de añadir detalles
        And cargo mi foto de perfil
        And ingreso mi nickname "Mikekikeeee05"
        And hago clic en el boton de usuario activo
        And ingreso mi contraseña "Miki1234#"
        And confirmo mi contraseña "Miki1234#"
        And hago clic en el boton de guardar
        Then el empleado es registrado exitosamente con nombres "Miguel Alejandro" y apellido "Dueñas"


        
