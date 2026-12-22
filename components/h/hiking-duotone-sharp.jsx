import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.oh1n2c0xc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 9H7v5h4zm0 5l2 3v4m-2-7l-3 7m3-11l3 3h3m0-3v11M13 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.ut0um8g5a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 9h4v5H7Z");
}
</style><g class="ft5dv1b6b"><path class="ut0um8g5a"/><path class="oh1n2c0xc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:hiking-duotone-sharp"} {...others} />);
}

export default Component;
