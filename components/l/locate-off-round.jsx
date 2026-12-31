import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.gx0ui0baw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16.95 16.95a7 7 0 1 1-9.9-9.9M12 5a7 7 0 0 1 7 7m-7-9v2m0 14v2m-9-9h2m14 0h2M2 2l20 20");
}
</style><path class="gx0ui0baw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:locate-off-round"} {...others} />);
}

export default Component;
