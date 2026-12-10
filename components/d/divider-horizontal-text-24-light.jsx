import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bhej8qk_h {
  fill: currentColor;
  d: path("M16.5 19a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm4-4a.5.5 0 0 1 0 1h-17a.5.5 0 0 1 0-1zm-4-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1z");
}
</style><path class="bhej8qk_h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:divider-horizontal-text-24-light"} {...others} />);
}

export default Component;
