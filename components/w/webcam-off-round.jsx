import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.lbtfxsbon {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.05 5.05a7 7 0 0 0 9.9 9.9m1.988-4.012q.061-.46.062-.938a7 7 0 0 0-7.938-6.938M9.88 7.88a3 3 0 0 0 4.243 4.243M12 17v4m-4 0h8M4 2l18 18");
}
</style><path class="lbtfxsbon"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:webcam-off-round"} {...others} />);
}

export default Component;
