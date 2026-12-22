import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.tpjn8cgwd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.707 7.293a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L19.586 8l-2.293-2.293a1 1 0 0 1 1.414-1.414Z");
}

.w295xcbem {
  d: path("M6 19a1 1 0 0 0 1-1v-2a3 3 0 0 1 3-3h2a.997.997 0 0 0 1-1v-2a3 3 0 0 1 3-3h5a1 1 0 0 1 0 2h-5a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3h-2a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="tpjn8cgwd"/><path class="w295xcbem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollout-bulk-round"} {...others} />);
}

export default Component;
