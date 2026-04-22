import { Directive, Input } from '@angular/core';
import { ValidatorFn, ValidationErrors, AbstractControl, NG_VALIDATORS, Validator } from '@angular/forms';

export function compareInputValidator(crossFields: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const field1 = control.get(crossFields[0]);
    const field2 = control.get(crossFields[1]);

    if (!field1 || !field2) {
      return null; // controls not found
    }

    return field1.value === field2.value ? null : { compareValueError: true };
  };
}


@Directive({
  selector: '[appCompareInputValidate]',
  providers: [{ provide: NG_VALIDATORS, useExisting: CompareInputValidatorDirective, multi: true }]
})
export class CompareInputValidatorDirective implements Validator {
  @Input('appCompareInputValidate') crossFields: string[] = [];

  validate(control: AbstractControl): ValidationErrors | null {
    if (!this.crossFields || this.crossFields.length < 2) {
      return null;
    }
    const [field1, field2] = this.crossFields.map(f => control.get(f));
    if (!field1 || !field2) {
      return null;
    }
    return field1.value === field2.value ? null : { compareValueError: true };
  }
}