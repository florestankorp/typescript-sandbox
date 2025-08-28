import { describe, expect, it, vi } from "vitest";
import { EventEmitter } from "./event-emitter";

interface TestPayload {
  x: number;
  y: number;
}

describe("EventEmitter", () => {
  it("should emit events to listeners", () => {
    const emitter = new EventEmitter<TestPayload>();
    const mockListener = vi.fn();

    emitter.addListener("click", mockListener);
    emitter.emit("click", { x: 10, y: 20 });

    expect(mockListener).toHaveBeenCalledWith({ x: 10, y: 20 });
  });

  it("should allow chaining of methods", () => {
    const emitter = new EventEmitter<TestPayload>();
    const mockListener = vi.fn();

    emitter.addListener("click", mockListener).emit("click", { x: 5, y: 10 });

    expect(mockListener).toHaveBeenCalledWith({ x: 5, y: 10 });
  });

  // it("should throw error for incorrect payload", () => {
  //   const emitter = new EventEmitter<TestPayload>();

  //   // @ts-expect-error - Testing runtime error for invalid payload
  //   expect(() => emitter.emit("click", {})).toThrow(
  //     "Error: Invalid payload provided"
  //   );
  // });

  it("should throw error for unknown event type", () => {
    const emitter = new EventEmitter<TestPayload>();

    // @ts-expect-error - Testing runtime error for invalid event
    expect(() => emitter.emit("unknownEvent", { x: 1, y: 1 })).toThrow(
      "Error: Event not recognized"
    );
  });
});
