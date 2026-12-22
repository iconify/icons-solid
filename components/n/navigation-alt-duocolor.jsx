import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.r0xh17bqk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 12l2.368 7.103a.828.828 0 0 1-1.157 1.003l-3.317-1.659a2 2 0 0 0-1.788 0l-3.317 1.659a.828.828 0 0 1-1.157-1.003l4.736-14.206c.202-.607 1.062-.607 1.264 0z");
}
</style><path class="r0xh17bqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:navigation-alt-duocolor"} {...others} />);
}

export default Component;
