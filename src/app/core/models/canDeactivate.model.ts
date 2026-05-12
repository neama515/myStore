export interface ICanComponentDeactivate{
  CanDeactivate:()=>boolean | Promise<boolean>
}
