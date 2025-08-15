import { produce } from "~/lib/utils";

export class ContextStore {
  private _listeners: Set<VoidFunction>;
  public _stateExample: {
    example: string[];
  };

  constructor() {
    this._stateExample = { example: ["example"] };
    this._listeners = new Set();
    this.loadFromStorage();
  }

  public subscribe = (listener: VoidFunction) => {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  };

  private notify = () => {
    this._listeners.forEach((listener) => listener());
  };

  public addState = (value: string): void => {
    this._stateExample = produce(this._stateExample, (draft) => {
      draft.example.push(value);
    });
    this.save();
    this.notify();
  };

  public removeState = (value: string): void => {
    this._stateExample = produce(this._stateExample, (draft) => {
      draft.example.splice(draft.example.indexOf(value), 1);
      // or another logic, drop to here block
    });
    this.save();
    this.notify();
  };

  private save = (): void => {
    localStorage.setItem("state", JSON.stringify(this._stateExample));
  };

  public loadFromStorage = () => {
    const savedCart = localStorage.getItem("state");
    if (savedCart) {
      this._stateExample = produce(this._stateExample, (draft) => {
        Object.assign(draft, JSON.parse(savedCart));
      });
      this.notify();
    }
  };
}
