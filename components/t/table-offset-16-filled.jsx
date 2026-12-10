import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":16,"height":16};
const content = `<style>.ryp-5myum {
  fill: currentColor;
  d: path("M10 14H4.5A2.5 2.5 0 0 1 2 11.5V11h8zm4-2.5a2.5 2.5 0 0 1-2.5 2.5H11v-3h3zM5 10H2V6h3zm9 0H6V6h8zm-4-5H2v-.5A2.5 2.5 0 0 1 4.5 2H10zm1.5-3A2.5 2.5 0 0 1 14 4.5V5h-3V2z");
}
</style><path class="ryp-5myum"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:table-offset-16-filled"} {...others} />);
}

export default Component;
