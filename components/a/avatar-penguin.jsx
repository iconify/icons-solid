import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/j58npxl4q.css';
import '../../css/l/lpyo8c9cf.css';
import '../../css/k/kdsnk1b4o.css';
import '../../css/h/htzo5g56t.css';
import '../../css/c/cs54zc16r.css';
import '../../css/o/o95g5ojks.css';
import '../../css/v/vj-noub1p.css';
import '../../css/v/v__ktfbwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="j58npxl4q wm-shadow"/><path class="lpyo8c9cf"/><path class="kdsnk1b4o"/><path class="htzo5g56t"/><path class="cs54zc16r wm-a"/><path class="o95g5ojks wm-a"/><path class="vj-noub1p"/><path class="v__ktfbwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:avatar-penguin"} {...others} />);
}

export default Component;
