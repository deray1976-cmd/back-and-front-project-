package com.example.clientmanager.dto;

import javax.validation.Constraint;
import javax.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * ValidDni - Anotació per validar DNI espanyol.
 */
@Constraint(validatedBy = DniValidator.class)
@Target({ ElementType.FIELD, ElementType.METHOD, ElementType.PARAMETER, ElementType.ANNOTATION_TYPE })
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidDni {
    String message() default "DNI invàlid - format: 8 dígits seguits d'una lletra";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}