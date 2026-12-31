import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qbmpchbch {
  fill: currentColor;
  d: path("M13 11v9h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-9H8a2.32 2.32 0 0 1-2.131-3.232l1.692-3.95A3 3 0 0 1 10.319 2h3.362c1.2 0 2.285.715 2.758 1.818l1.692 3.95A2.32 2.32 0 0 1 16 11Z");
}
</style><path class="qbmpchbch"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:floor-lamp-fill-round"} {...others} />);
}

export default Component;
