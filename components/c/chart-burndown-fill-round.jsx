import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.n33l7_bfi {
  fill: currentColor;
  d: path("M4 4v12a3 3 0 0 0 3 3h12.382l-2.724-5.447a1 1 0 0 0-.894-.553h-.632a3 3 0 0 1-2.572-1.457l-1.835-3.057A1 1 0 0 0 9.868 8H7a1 1 0 0 1 0-2h2.868a3 3 0 0 1 2.572 1.457l1.835 3.057a1 1 0 0 0 .857.486h.632a3 3 0 0 1 2.683 1.658l3.447 6.895A1 1 0 0 1 21 21H7a5 5 0 0 1-5-5V4a1 1 0 0 1 2 0");
}
</style><path class="n33l7_bfi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chart-burndown-fill-round"} {...others} />);
}

export default Component;
