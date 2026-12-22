import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.du1yf95uq {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v6h-4a3 3 0 1 0 0 6h4v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm16.586 10H11a1 1 0 0 1 0-2h7.586l-1.293-1.293a1 1 0 0 1 1.414-1.414l3 3a1 1 0 0 1 .009 1.405l-.001.001l-.001.001l-.005.005l-.001.001l-.001.001l-3 3a1 1 0 0 1-1.414-1.414Z");
}
</style><path class="du1yf95uq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:log-out-fill-sharp"} {...others} />);
}

export default Component;
