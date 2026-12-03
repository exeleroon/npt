import {DRAG} from "./orbitConfig.ts";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Where the visitor wants the globe to be. Pointer and keyboard handlers only ever talk to
 * this object; the render loop reads `yaw` / `pitch` and eases the mesh towards them. Keeping
 * it outside React state means a drag never re-renders anything.
 */
export class GlobeRotation {
    yaw = 0;
    pitch = 0.22;

    private dragging = false;
    private lastX = 0;
    private lastY = 0;

    get isDragging(): boolean {
        return this.dragging;
    }

    startDrag(x: number, y: number): void {
        this.dragging = true;
        this.lastX = x;
        this.lastY = y;
    }

    /**
     * @param allowPitch false for touch: vertical movement there belongs to page scrolling.
     */
    dragTo(x: number, y: number, allowPitch: boolean): void {
        if (!this.dragging) return;

        this.yaw += (x - this.lastX) * DRAG.sensitivity;
        if (allowPitch) {
            this.tilt((y - this.lastY) * DRAG.sensitivity);
        }

        this.lastX = x;
        this.lastY = y;
    }

    endDrag(): void {
        this.dragging = false;
    }

    /** Rotates around the vertical axis by `angle` radians — keyboard steps and the idle spin. */
    spin(angle: number): void {
        this.yaw += angle;
    }

    /** Tips the globe towards or away from the viewer, within ±DRAG.maxPitch. */
    tilt(angle: number): void {
        this.pitch = clamp(this.pitch + angle, -DRAG.maxPitch, DRAG.maxPitch);
    }
}
