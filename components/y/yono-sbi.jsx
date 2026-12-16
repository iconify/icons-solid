import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.kvp1h43na {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.192 45.5c11.854-.659 20.93-10.811 20.272-22.676S34.662 1.874 22.808 2.534C10.954 3.193 1.878 13.345 2.536 25.21c.608 10.944 9.338 19.682 20.272 20.29V27.57a3.586 3.586 0 1 1 2.384 0z");
}
</style><path class="kvp1h43na"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:yono-sbi"} {...others} />);
}

export default Component;
