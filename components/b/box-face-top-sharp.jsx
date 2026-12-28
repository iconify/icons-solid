import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.noc1krnmf {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L22 6.8477L12 12L2 6.8477ZM2 10.7377L2 17.1523L12 22L22 17.1523L22 10.7377M12 15L12 22");
}
</style><path class="noc1krnmf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:box-face-top-sharp"} {...others} />);
}

export default Component;
