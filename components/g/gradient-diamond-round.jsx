import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o-20j8uln {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm11 2l2.293 2.293a1 1 0 0 1 0 1.414l-3.586 3.586a1 1 0 0 1-1.414 0l-3.586-3.586a1 1 0 0 1 0-1.414l3.586-3.586a1 1 0 0 1 1.414 0z");
}
</style><path class="o-20j8uln"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:gradient-diamond-round"} {...others} />);
}

export default Component;
