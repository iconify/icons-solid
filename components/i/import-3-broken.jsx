import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/f/fj2x3m87u.css';
import '../../css/e/egl_7g80n.css';
import '../../css/q/qg-dqbbcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="fj2x3m87u"/><path class="egl_7g80n"/><path class="qg-dqbbcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-3-broken"} {...others} />);
}

export default Component;
