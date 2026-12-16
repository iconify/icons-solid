import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/i/i57yq5b5a.css';
import '../../css/q/qmauy_88m.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/qmnfak5sl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="i57yq5b5a wm-deco"/><path class="qmauy_88m wm-deco"/><path class="lvk83nb7b wm-k"/><path class="qmnfak5sl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-single-blueprint"} {...others} />);
}

export default Component;
