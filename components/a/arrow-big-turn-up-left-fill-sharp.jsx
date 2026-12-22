import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.l3-0_cbpx {
  fill: currentColor;
  d: path("M13 15h-1v4a1.002 1.002 0 0 1-1.707.707l-8-8a1 1 0 0 1 0-1.414l8-8A1 1 0 0 1 12 3v4h1c4.925.002 6.952 4.236 8 8.347c.463 1.815.76 3.671.992 5.529a.999.999 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082");
}
</style><path class="l3-0_cbpx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:arrow-big-turn-up-left-fill-sharp"} {...others} />);
}

export default Component;
