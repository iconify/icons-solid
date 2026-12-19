import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t7x5__bmx.css';
import '../../css/s/s_tp6rebw.css';
import '../../css/k/k3hsk-4_e.css';
import '../../css/y/yxje-bb2v.css';
import '../../css/z/zyfp9lb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t7x5__bmx"/><path class="s_tp6rebw"/><path class="k3hsk-4_e"/><path class="yxje-bb2v"/><path class="zyfp9lb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-bulk"} {...others} />);
}

export default Component;
