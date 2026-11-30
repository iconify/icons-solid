import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bas14f_tk.css';
import '../../css/u/u_j4ns29q.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/a/a_e9xnb7h.css';
import '../../css/z/zqasetbig.css';
import '../../css/a/axpbcy2ip.css';
import '../../css/v/vajax-0mf.css';
import '../../css/e/e7hvcz_yb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bas14f_tk"/><path class="u_j4ns29q"/><path class="w7ev3oimy"/><path class="a_e9xnb7h"/><path class="zqasetbig"/><path class="axpbcy2ip"/><path class="vajax-0mf"/><path class="e7hvcz_yb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-column-decreasing-duotone"} {...others} />);
}

export default Component;
