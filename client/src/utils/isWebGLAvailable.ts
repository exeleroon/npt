/** True when the browser can create a WebGL context — false with hardware acceleration off or on very old devices. */
export const isWebGLAvailable = (): boolean => {
    try {
        const canvas = document.createElement('canvas');

        return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
    } catch {
        // Some privacy modes throw instead of returning null — either way there is no WebGL.
        return false;
    }
};
