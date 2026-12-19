import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/lqidv5bgk.css';
import '../../css/z/z3fkz75um.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdsuo_7cs"/><g class="n52mgrb1s"><path class="lqidv5bgk"/><path class="z3fkz75um"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-3-twotone"} {...others} />);
}

export default Component;
