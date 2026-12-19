import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mu17a3spy.css';
import '../../css/t/t0jf9qbbv.css';
import '../../css/b/bzqyuzgdh.css';
import '../../css/g/gz9-73rbr.css';
import '../../css/k/k0_x54bxd.css';
import '../../css/y/ytcu_rbav.css';
import '../../css/t/t_5w38bpm.css';
import '../../css/t/tp8f46x6a.css';
import '../../css/m/m3l0_f9pw.css';
import '../../css/r/rxm6u_5iy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mu17a3spy"/><path class="t0jf9qbbv"/><path class="bzqyuzgdh"/><path class="gz9-73rbr"/><path class="k0_x54bxd"/><path class="ytcu_rbav"/><path class="t_5w38bpm"/><path class="tp8f46x6a"/><path class="m3l0_f9pw"/><path class="rxm6u_5iy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-tool-2-broken"} {...others} />);
}

export default Component;
