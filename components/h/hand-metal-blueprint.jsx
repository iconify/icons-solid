import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jlvwmsh4c.css';
import '../../css/v/v8o7sffoa.css';
import '../../css/z/zvx8lwbrt.css';
import '../../css/q/q2le8fy7h.css';
import '../../css/e/e8l8y5bzl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="jlvwmsh4c wm-deco"/><path class="v8o7sffoa wm-deco"/><path class="wm-k zvx8lwbrt"/><path class="q2le8fy7h wm-k"/><path class="e8l8y5bzl wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-metal-blueprint"} {...others} />);
}

export default Component;
