import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.vznz5abmf {
  fill: currentColor;
  d: path("M4 3v18a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3-1h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2m-9 2h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m9 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M7 11h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2m-9 3h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m9 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M7 20h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2");
}
</style><path class="vznz5abmf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:border-left-fill-sharp"} {...others} />);
}

export default Component;
