import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hh27xrbce {
  d: path("M14 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-2 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm-2 5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.huehz0upv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18 13.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 15l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 16.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 15l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="huehz0upv"/><path class="hh27xrbce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:list-close-bulk-round"} {...others} />);
}

export default Component;
