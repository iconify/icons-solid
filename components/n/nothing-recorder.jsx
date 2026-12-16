import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.jfe5f__hv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 5.5v37m-4.625-24.667v12.333m-4.625-9.249v6.167M5.5 23.5v1m4.625-1v1m18.5-6.667v12.333m4.625-9.249v6.167M42.5 23.5v1m-4.625-1v1");
}
</style><path class="jfe5f__hv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:nothing-recorder"} {...others} />);
}

export default Component;
