import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.id66mobql {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4ZM3 12a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4Zm9 9a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4m0-9a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4m0-9v18");
}
</style><path class="id66mobql"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pinwheel-sharp"} {...others} />);
}

export default Component;
