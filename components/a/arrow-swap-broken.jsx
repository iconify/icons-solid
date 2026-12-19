import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d8vkvfvxh.css';
import '../../css/p/pq72greyk.css';
import '../../css/d/d6qhlacyw.css';
import '../../css/x/x49616e_a.css';
import '../../css/r/rpah_xbnh.css';
import '../../css/f/fb1abzbhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="d8vkvfvxh"/><path class="pq72greyk"/><path class="d6qhlacyw"/><path class="x49616e_a"/><path class="rpah_xbnh"/><path class="fb1abzbhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-broken"} {...others} />);
}

export default Component;
