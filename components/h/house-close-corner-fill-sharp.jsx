import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zjg89vban {
  fill: currentColor;
  d: path("m12.659 2.247l8 7c.217.19.341.465.341.753v2a1 1 0 0 1-1 1h-3.991A2.985 2.985 0 0 0 13 16.009v3.995c-.002.251.029.504.09.747A1 1 0 0 1 12.121 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0m4.048 13.046L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="zjg89vban"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-close-corner-fill-sharp"} {...others} />);
}

export default Component;
