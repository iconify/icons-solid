import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.v87muv_3c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 12C14 15.3137 11.3137 18 8 18C4.6863 18 2 15.3137 2 12C2 8.6863 4.6863 6 8 6C6.6412 7.6985 6.7768 10.1471 8.3149 11.6851C9.8529 13.2232 12.3015 13.3588 14 12ZM18 9V2M14.5 5.5L18 2L21.5 5.5M2 22H22");
}
</style><path class="v87muv_3c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:moonrise"} {...others} />);
}

export default Component;
