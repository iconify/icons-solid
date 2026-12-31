import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ukyc80c6i {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h3a1 1 0 0 1 1 1v3H3V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 2 0ZM3 21V10h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1m11.707-3.707L13.414 16l1.293-1.293a.999.999 0 1 0-1.414-1.414L12 14.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414L10.586 16l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 17.414l1.293 1.293a.999.999 0 1 0 1.414-1.414");
}
</style><path class="ukyc80c6i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:calendar-close-fill-sharp"} {...others} />);
}

export default Component;
