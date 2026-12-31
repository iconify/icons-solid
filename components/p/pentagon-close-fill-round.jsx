import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.r5x121b4s {
  fill: currentColor;
  d: path("M15.155 22h-6.31a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22m-4.448-11.707a.999.999 0 1 0-1.414 1.414L10.586 13l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 14.414l1.293 1.293a.999.999 0 1 0 1.414-1.414L13.414 13l1.293-1.293a.999.999 0 1 0-1.414-1.414L12 11.586Z");
}
</style><path class="r5x121b4s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-close-fill-round"} {...others} />);
}

export default Component;
