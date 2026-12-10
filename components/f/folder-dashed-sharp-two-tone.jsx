import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.w0_ru_bvk {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10.5L3 4L9.5 4L12 6.5L14.5 6.5M17 6.5L21 6.5L21 10.5M21 13L21 20L17 20M14.5 20L9.5 20M7 20L3 20L3 13");
}
</style><path class="w0_ru_bvk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:folder-dashed-sharp-two-tone"} {...others} />);
}

export default Component;
