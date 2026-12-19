import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ynph25bvj.css';
import '../../css/s/s_tp6rebw.css';
import '../../css/k/k3hsk-4_e.css';
import '../../css/y/yxje-bb2v.css';
import '../../css/z/zyfp9lb_f.css';
import '../../css/p/ph8zhzb4y.css';
import '../../css/m/mi0cbppzh.css';
import '../../css/o/o-a6nkvwn.css';
import '../../css/d/d79y7ys-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ynph25bvj"/><path class="s_tp6rebw"/><path class="k3hsk-4_e"/><path class="yxje-bb2v"/><path class="zyfp9lb_f"/></g><path class="ph8zhzb4y"/><path class="mi0cbppzh"/><path class="o-a6nkvwn"/><path class="d79y7ys-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-duotone"} {...others} />);
}

export default Component;
