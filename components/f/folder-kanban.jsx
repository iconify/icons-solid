import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y5ce0yclu.css';
import '../../css/c/caybg5byr.css';
import '../../css/r/rgzfcqbib.css';
import '../../css/g/gkc6bvbmg.css';
import '../../css/s/sbky0yqwq.css';
import '../../css/x/x_ydwu-cx.css';
import '../../css/p/p4z3j6bmt.css';
import '../../css/d/d6ed8ebnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k y5ce0yclu"/><path class="caybg5byr wm-deco"/><path class="rgzfcqbib wm-k"/><path class="gkc6bvbmg wm-k"/><path class="sbky0yqwq wm-shadow"/><path class="wm-shine x_ydwu-cx"/><path class="p4z3j6bmt wm-shine"/><path class="d6ed8ebnx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-kanban"} {...others} />);
}

export default Component;
