import { CanDeactivateFn } from '@angular/router';
import { ICanComponentDeactivate } from '../models/canDeactivate.model';

export const checkSignupGuard: CanDeactivateFn<ICanComponentDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
return component.CanDeactivate? component.CanDeactivate() : true
};
