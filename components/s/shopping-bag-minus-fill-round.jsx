import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.htbi3b1dw {
  fill: currentColor;
  d: path("M7.035 6.401a5.001 5.001 0 0 1 9.93 0A4.99 4.99 0 0 1 20 11v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5v-6a4.99 4.99 0 0 1 3.035-4.599M9.17 6h5.66a3.002 3.002 0 0 0-5.66 0M9 15h6a1 1 0 0 0 0-2H9a1 1 0 0 0 0 2");
}
</style><path class="htbi3b1dw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:shopping-bag-minus-fill-round"} {...others} />);
}

export default Component;
