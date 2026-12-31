import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hgo9gjtap {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm3-1.243L7.243 4H21a1 1 0 0 1 1 1Z");
}

.y5txzdbfl {
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L13.586 16H8a1 1 0 0 1 0-2h3.586L1.293 3.707a.999.999 0 1 1 1.414-1.414M15.01 8a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2Zm3 0a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Zm-12 3a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2Zm12 0a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="hgo9gjtap"/><path class="y5txzdbfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:keyboard-off-bulk-sharp"} {...others} />);
}

export default Component;
