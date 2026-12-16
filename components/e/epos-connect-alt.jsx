import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.fz_uf1b3u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.379 9.314H17.767m24.612 14.683H17.767M42.379 38.68H17.767m-.011-7.336H5.621M17.756 16.65H5.621M17.756 5.5v37");
}
</style><path class="fz_uf1b3u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:epos-connect-alt"} {...others} />);
}

export default Component;
