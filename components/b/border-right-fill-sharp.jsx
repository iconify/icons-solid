import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.os9oqkb0m {
  fill: currentColor;
  d: path("M3 2h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m5 19a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM3 6h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m9 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m-9 5h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2M3 16h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m9 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m-9 4h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2");
}
</style><path class="os9oqkb0m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:border-right-fill-sharp"} {...others} />);
}

export default Component;
