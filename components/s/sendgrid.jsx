import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.kqvc4-_mb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42 18v12H30M6 30V18h12m0 0h12v12H18zM30 6h12v12H30zM6 30h12v12H6zm12-12V6h12m0 24v12H18");
}
</style><path class="kqvc4-_mb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:sendgrid"} {...others} />);
}

export default Component;
