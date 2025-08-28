type TEvent = "click" | "keyPress";
type Listener<T> = (payload: T) => void;

export class EventEmitter<P> {
  private listeners: Record<TEvent, Listener<P>[]> = {
    click: [],
    keyPress: [],
  };

  public addListener(type: TEvent, callBack: Listener<P>): EventEmitter<P> {
    this.listeners![type].push(callBack);

    return this;
  }

  public emit(type: TEvent, payload: P): EventEmitter<P> | undefined {
    if (type !== "click" && type !== "keyPress") {
      throw new TypeError("Error: Event not recognized");
    }

    for (const listener of this.listeners[type]) {
      listener(payload);
    }

    return this;
  }
}
