import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ixsefntfm {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L18.586 20H3a1 1 0 0 1-1-1V5a1 1 0 0 1 .649-.936L1.293 2.707a.999.999 0 1 1 1.414-1.414M22 17.757L8.243 4H21a1 1 0 0 1 1 1ZM7 9a1 1 0 0 0 0 2h2.586l-2-2Zm0 4a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Z");
}
</style><path class="ixsefntfm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:captions-off-fill-sharp"} {...others} />);
}

export default Component;
