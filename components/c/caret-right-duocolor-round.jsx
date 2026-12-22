import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e1y6m80ok {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 12V9c0-.369.446-.554.707-.293l2.586 2.586a1 1 0 0 1 0 1.414l-2.586 2.586A.414.414 0 0 1 10 15z");
}
</style><path class="e1y6m80ok"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-right-duocolor-round"} {...others} />);
}

export default Component;
