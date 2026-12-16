import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b3bfkybmo.css';
import '../../css/d/d45l1ubbl.css';
import '../../css/o/o_adubbjn.css';
import '../../css/z/z6596dbqk.css';
import '../../css/d/dsr-3-bzv.css';
import '../../css/p/p-oel8bws.css';
import '../../css/k/knovgqb-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b3bfkybmo wm-shadow"/><path class="d45l1ubbl"/><path class="o_adubbjn"/><path class="z6596dbqk"/><path class="dsr-3-bzv"/><path class="p-oel8bws"/><path class="knovgqb-v wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:alarm-clock-plus"} {...others} />);
}

export default Component;
