import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ymc8s1ymu {
  fill: currentColor;
  d: path("M22 5v3H2V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1m0 5v1a1 1 0 0 1-1 1h-4.009a3 3 0 0 0-2.116.875l-3 3A3 3 0 0 0 11 17.988v.03q-.002.373.09.734A1 1 0 0 1 10.121 20H3a1 1 0 0 1-1-1v-9Zm-12 5v-.009A1 1 0 0 0 9 14H7a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1m12 0v3a1 1 0 0 1-1 1h-4.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414L16.414 17H20v-2a1 1 0 0 1 2 0");
}
</style><path class="ymc8s1ymu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:credit-card-return-corner-fill-sharp"} {...others} />);
}

export default Component;
