import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.k5udjob7w {
  d: path("M21 20h-4a1 1 0 0 1-1-1v-4a1 1 0 0 0-1-1h-4a1 1 0 0 1-1-1V9a1 1 0 0 0-1-1H3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nwkl24b8e {
  stroke-opacity: 0.4;
  d: path("M6 5L3 8l3 3");
}
</style><g class="nrj6p8qat"><path class="nwkl24b8e"/><path class="k5udjob7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollback-duocolor"} {...others} />);
}

export default Component;
