import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.uvwa1r4tg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m11.293-2.707l-2 2a1 1 0 0 0 0 1.414l2 2c.63.63 1.707.184 1.707-.707v-4c0-.89-1.077-1.337-1.707-.707M8 9v6");
}
</style><path class="uvwa1r4tg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:circle-skip-back"} {...others} />);
}

export default Component;
