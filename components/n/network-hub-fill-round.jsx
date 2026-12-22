import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.yvmg1eb9j {
  fill: currentColor;
  d: path("m7.708 6.293l2.26 2.261a4.01 4.01 0 0 1 4.064 0l2.26-2.261a3 3 0 1 1 1.415 1.415l-2.261 2.26a4.01 4.01 0 0 1 0 4.064l2.261 2.26a3 3 0 1 1-1.415 1.415l-2.26-2.261a4.01 4.01 0 0 1-4.064 0l-2.26 2.261a3 3 0 1 1-1.415-1.415l2.261-2.26a4.01 4.01 0 0 1 0-4.064l-2.261-2.26a3 3 0 1 1 1.415-1.415");
}
</style><path class="yvmg1eb9j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:network-hub-fill-round"} {...others} />);
}

export default Component;
