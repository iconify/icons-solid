import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hxeyttp7z.css';
import '../../css/z/z3ys52bre.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/i/is_-82b8q.css';
import '../../css/c/c0tilwb_l.css';
import '../../css/z/z1t_i1b-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="hxeyttp7z wm-deco"/><path class="wm-deco z3ys52bre"/><path class="cf3uzcrzx wm-deco"/><path class="is_-82b8q wm-k"/><path class="c0tilwb_l wm-s"/><path class="wm-s z1t_i1b-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:phone-plus-blueprint"} {...others} />);
}

export default Component;
