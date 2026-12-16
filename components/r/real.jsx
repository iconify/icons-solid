import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.ygucfu7zs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m13.965 10.442l-1.876-3.21H5.5l19.598 33.536l3.147-5.89L16.483 14.75h17.842l-3.418 5.127h5.303l3.418-5.127l2.872-4.308z");
}
</style><path class="ygucfu7zs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:real"} {...others} />);
}

export default Component;
