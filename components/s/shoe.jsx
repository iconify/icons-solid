import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/q/q6-6_3e_k.css';
import '../../css/b/b_z3z3bio.css';
import '../../css/u/u4l79pbft.css';
import '../../css/r/rsdnpcboj.css';
import '../../css/l/l_9_l5wmw.css';
import '../../css/c/calslv73u.css';
import '../../css/f/ff32_xj3d.css';
import '../../css/t/t733qwyaf.css';
import '../../css/a/abv0gqbkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="q6-6_3e_k wm-shadow"/><path class="b_z3z3bio wm-shadow"/><path class="u4l79pbft wm-shadow"/><path class="rsdnpcboj wm-shadow"/><path class="l_9_l5wmw wm-k"/><path class="calslv73u wm-k"/><path class="ff32_xj3d wm-k"/><path class="t733qwyaf wm-a"/><path class="abv0gqbkd wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:shoe"} {...others} />);
}

export default Component;
