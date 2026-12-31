import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.j51qonb1r {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m5 9c0-.265.105-.52.293-.707L11.586 12a2 2 0 0 1 2.828 0l.586.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 11 19H9a1 1 0 0 1-1-1Z");
}

.mxyhr4b3d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17 3a5 5 0 0 1 5 5v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z");
}
</style><g class="cuyn6tgcc"><path class="mxyhr4b3d"/><path class="j51qonb1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:window-edit-bulk-round"} {...others} />);
}

export default Component;
