import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.tdtdejxao {
  fill: currentColor;
  d: path("M15.155 22h-6.31a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22M9 12a1 1 0 0 0 2 0a1.001 1.001 0 0 1 1.707-.707a1 1 0 0 1 .215 1.094A.99.99 0 0 1 12 13a1 1 0 0 0 0 2a3 3 0 1 0-3-3m3 4a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Z");
}
</style><path class="tdtdejxao"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-help-fill-round"} {...others} />);
}

export default Component;
