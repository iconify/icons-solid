import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.p788eoisv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M3.5 19.116v12.38l20.5 13m20.5-25.38v12.38l-20.5 13M3.5 19.116l20.5 13m20.5-13l-20.5 13m-12.24-7.83a14 14 0 0 1 3.308-17.56a14 14 0 0 1 17.87 0a14 14 0 0 1 3.308 17.56M3.5 19.116l6.756-4.284M44.5 19.116l-6.756-4.284M24 32.116v12.38");
}
</style><path class="p788eoisv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:roundcube"} {...others} />);
}

export default Component;
