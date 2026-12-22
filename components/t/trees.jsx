import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ju6m6kb5j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 11l2.553 5.106A.618.618 0 0 1 12 17H4a.618.618 0 0 1-.553-.894L6 11H5a.535.535 0 0 1-.445-.832l2.89-4.336a.667.667 0 0 1 1.11 0l2.89 4.336A.535.535 0 0 1 11 11zm-2 6v4m6-15l1.445-2.168a.69.69 0 0 1 1.136-.018l3.838 5.372c.243.34 0 .814-.419.814h-2l2.606 6.08A.66.66 0 0 1 20 17h-3m0 0v4");
}
</style><path class="ju6m6kb5j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:trees"} {...others} />);
}

export default Component;
