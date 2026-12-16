import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.mnpptvb8y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.07 5.5v37H9.5c-2.21 0-4-1.79-4-4v-29c0-2.21 1.79-4 4-4zM42.5 31.28v7.22a4 4 0 0 1-4 4H22.88v-9.22a2 2 0 0 1 2-2zm0-21.78v18.36H22.88V17.5c0-6.627 5.373-12 12-12h3.62a4 4 0 0 1 4 4");
}
</style><path class="mnpptvb8y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:winx-launcher"} {...others} />);
}

export default Component;
