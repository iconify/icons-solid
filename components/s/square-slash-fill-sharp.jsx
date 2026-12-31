import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cfp2ei62r {
  fill: currentColor;
  d: path("m4.414 3l-1-1H21a1 1 0 0 1 1 1v17.586Zm14.172 17l2 2H3a1 1 0 0 1-1-1V3.414Z");
}
</style><path class="cfp2ei62r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:square-slash-fill-sharp"} {...others} />);
}

export default Component;
