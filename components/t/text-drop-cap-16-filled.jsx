import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":16,"height":16};
const content = `<style>.r-iu83lxf {
  fill: currentColor;
  d: path("M13.25 12a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5zM5.5 2.5a.75.75 0 0 1 .69.458l2.75 6.5a.75.75 0 1 1-1.38.584L6.907 8.5H4.093l-.653 1.542a.75.75 0 1 1-1.38-.584l2.75-6.5l.05-.1A.75.75 0 0 1 5.5 2.5M13.25 9a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zM4.728 7h1.544L5.5 5.174zm8.522-4a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5z");
}
</style><path class="r-iu83lxf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:text-drop-cap-16-filled"} {...others} />);
}

export default Component;
