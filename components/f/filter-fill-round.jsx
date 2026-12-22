import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.kkasdmb5z {
  fill: currentColor;
  d: path("M19 3a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-4.828 4.828a1 1 0 0 0-.293.707v3.936a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5a2 2 0 0 1 2-2Z");
}
</style><path class="kkasdmb5z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:filter-fill-round"} {...others} />);
}

export default Component;
