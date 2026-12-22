import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.gxgm43bqw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 15v6a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2.121a1 1 0 0 1-1.249.969A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15");
}

.uuyh4mmja {
  d: path("M11 2h2a3 3 0 0 1 .001 6H11C9.343 8 8 6.658 8 5.002V5a3 3 0 0 1 3-3m8 16a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="gxgm43bqw"/><path class="uuyh4mmja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:clipboard-warning-corner-bulk-round"} {...others} />);
}

export default Component;
