import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.iseijxbks {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414L19.586 20H3a1 1 0 0 1-1-1v-9h7.586l-2-2H2V5a1 1 0 0 1 1-1h.586L2.293 2.707a.999.999 0 1 1 1.414-1.414M13.243 8l-4-4H21a1 1 0 0 1 1 1v3ZM22 10v6.757L15.243 10ZM7 16h4a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2");
}
</style><path class="iseijxbks"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-off-fill-sharp"} {...others} />);
}

export default Component;
