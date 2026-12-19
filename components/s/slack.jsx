import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/ztmndi1nm.css';
import '../../css/j/j0x57zb8x.css';
import '../../css/b/bxr9l2bxx.css';
import '../../css/a/a0aegb_xi.css';
import '../../css/k/kpkj0nqtu.css';
import '../../css/s/squq0vios.css';
import '../../css/t/tfq-qrbxc.css';
import '../../css/n/nw1v_q10q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ztmndi1nm"/><path class="j0x57zb8x"/><path class="bxr9l2bxx"/><path class="a0aegb_xi"/><path class="kpkj0nqtu"/><path class="squq0vios"/><path class="tfq-qrbxc"/><path class="nw1v_q10q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slack"} {...others} />);
}

export default Component;
