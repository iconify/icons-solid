import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ctr0u1usn {
  fill: currentColor;
  d: path("M13.757 2.03A.998.998 0 0 1 15 3v1h3a1 1 0 0 1 1 1v15h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V6h-2v15a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h2V5a1 1 0 0 1 .757-.97ZM10 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Z");
}
</style><path class="ctr0u1usn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:door-open-fill-sharp"} {...others} />);
}

export default Component;
