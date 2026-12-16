import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/m/mvm1iab0u.css';
import '../../css/l/l1ic86vxw.css';
import '../../css/l/luwjvmbwy.css';
import '../../css/g/guxbes33l.css';
import '../../css/j/jfz6mqzfr.css';
import '../../css/v/vn9n4obyk.css';
import '../../css/m/mamj31z5h.css';
import '../../css/r/rl1rttwal.css';
import '../../css/f/fg6rjybdr.css';
import '../../css/l/l-tovfbga.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="mvm1iab0u wm-shadow"/><path class="l1ic86vxw"/><path class="luwjvmbwy"/><path class="guxbes33l"/><path class="jfz6mqzfr wm-shine"/><path class="vn9n4obyk wm-s"/><path class="mamj31z5h wm-s"/><path class="rl1rttwal wm-s"/><path class="fg6rjybdr wm-deco"/><path class="l-tovfbga wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:pencil-off"} {...others} />);
}

export default Component;
