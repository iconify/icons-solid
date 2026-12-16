import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wj28ilbiu.css';
import '../../css/t/tw_-98bno.css';
import '../../css/p/pqzn0-b8h.css';
import '../../css/p/pfgnpyyab.css';
import '../../css/w/wiqtl4bwe.css';
import '../../css/d/du_j_tb1s.css';
import '../../css/w/wlw1gtl4r.css';
import '../../css/b/bny72dbie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wj28ilbiu wm-shadow"/><path class="tw_-98bno"/><path class="pqzn0-b8h"/><path class="pfgnpyyab"/><path class="wiqtl4bwe wm-s"/><path class="du_j_tb1s wm-shine"/><path class="wlw1gtl4r"/><path class="bny72dbie wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hand-helping"} {...others} />);
}

export default Component;
