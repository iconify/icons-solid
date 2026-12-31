import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bz2wx0ban {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 18.707l-2 2a5.243 5.243 0 0 1-7.414 0l-5-5a5.243 5.243 0 0 1 0-7.414l5-5a5.243 5.243 0 0 1 7.414 0l5 5a5.243 5.243 0 0 1 0 7.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.qgm7nwbbd {
  d: path("M17.707 11.293a1 1 0 0 1 0 1.414l-5 5A1 1 0 0 1 11 17V7a1.002 1.002 0 0 1 1.707-.707ZM13 9.414v5.172L15.586 12Z");
}
</style><g class="cuyn6tgcc"><path class="bz2wx0ban"/><path class="qgm7nwbbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:diamond-progress-half-bulk-round"} {...others} />);
}

export default Component;
