import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.p1h1qab9p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.706 24.654c-.591 6.192-13.412 5.663-13.412 5.663v-6.97L5.5 32.682l11.794 9.056v-6.255c9.678.435 13.474-4.108 13.412-10.83");
}

.sp_9zabrv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.294 23.347c.591-6.193 13.412-5.664 13.412-5.664v6.97L42.5 15.319L30.706 6.262v6.255c-9.678-.435-13.474 4.108-13.412 10.83");
}
</style><path class="sp_9zabrv"/><path class="p1h1qab9p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:network-switch"} {...others} />);
}

export default Component;
