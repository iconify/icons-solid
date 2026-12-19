import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mu17a3spy.css';
import '../../css/r/r_3_jjbdq.css';
import '../../css/g/gz9-73rbr.css';
import '../../css/k/k0_x54bxd.css';
import '../../css/y/ytcu_rbav.css';
import '../../css/t/t_5w38bpm.css';
import '../../css/y/y9lzypqtx.css';
import '../../css/r/rxm6u_5iy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="mu17a3spy"/><path class="r_3_jjbdq"/><path class="gz9-73rbr"/></g><path class="k0_x54bxd"/><path class="ytcu_rbav"/><path class="t_5w38bpm"/><path class="y9lzypqtx"/><path class="rxm6u_5iy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-tool-2-twotone"} {...others} />);
}

export default Component;
