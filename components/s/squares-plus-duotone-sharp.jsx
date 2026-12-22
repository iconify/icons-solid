import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.pcgwesbns {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h7v7H3Zm0 11h7v7H3Zm11 0h7v7h-7Zm0-7h6m-3-3v6");
}

.zlke6mb6r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h7v7H3Zm0 11h7v7H3Zm11 0h7v7h-7Z");
}
</style><g class="ft5dv1b6b"><path class="zlke6mb6r"/><path class="pcgwesbns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:squares-plus-duotone-sharp"} {...others} />);
}

export default Component;
