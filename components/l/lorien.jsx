import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.ss-ykr10r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.425 24c2.524 10.051 12.449 15.687 21.28 16.78C4.37 43.22 17.492 8.65 18.586 2.762C20.181 13.864 48.36 18.49 29.728 37.067");
}
</style><path class="ss-ykr10r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:lorien"} {...others} />);
}

export default Component;
