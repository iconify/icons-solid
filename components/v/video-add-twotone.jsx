import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9ccdebma.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/c/ce3vf2b8p.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/m/mykk0xvak.css';
import '../../css/u/u74t0ubuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9ccdebma"/><g class="n52mgrb1s"><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/></g><path class="ce3vf2b8p"/><g class="fj-6xh4wb"><path class="mykk0xvak"/><path class="u74t0ubuz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-add-twotone"} {...others} />);
}

export default Component;
