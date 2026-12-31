import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.oewblwwrd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 3a.998.998 0 0 1 .981 1.196l-1.766 8.827A1 1 0 0 1 20 14v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7a1 1 0 0 1 .785-.977L7.019 4.196A1.003 1.003 0 0 1 8 3h4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1Z");
}

.sug64v9cx {
  d: path("M3 9V4a1 1 0 0 1 1-1h6a1 1 0 0 1 0 2H5v3h4a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1m7 4h8a1 1 0 0 1 0 2h-8a1 1 0 0 1 0-2m4 4h.01a1 1 0 0 1 0 2H14a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="oewblwwrd"/><path class="sug64v9cx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:blender-bulk-sharp"} {...others} />);
}

export default Component;
