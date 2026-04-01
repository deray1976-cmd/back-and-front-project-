package com.example.clientmanager.dto;

import javax.validation.ConstraintValidator;
import javax.validation.ConstraintValidatorContext;

/**
 * DniValidator - Validador per DNI espanyol.
 * Format: 8 dígits + 1 lletra (calculada amb mòdul 23).
 */
public class DniValidator implements ConstraintValidator<ValidDni, String> {

    private static final String DNI_PATTERN = "^[0-9]{8}[A-Z]$";

    @Override
    public void initialize(ValidDni constraintAnnotation) {
        // No initialization needed
    }

    @Override
    public boolean isValid(String dni, ConstraintValidatorContext context) {
        if (dni == null || dni.trim().isEmpty()) {
            return true; // Deixar que @NotBlank ho gestioni
        }

        dni = dni.trim().toUpperCase();

        if (!dni.matches(DNI_PATTERN)) {
            return false;
        }

        // Validar la lletra
        String digits = dni.substring(0, 8);
        char letter = dni.charAt(8);

        int number = Integer.parseInt(digits);
        char expectedLetter = calculateDniLetter(number);

        return letter == expectedLetter;
    }

    private char calculateDniLetter(int number) {
        String letters = "TRWAGMYFPDXBNJZSQVHLCKE";
        int index = number % 23;
        return letters.charAt(index);
    }
}