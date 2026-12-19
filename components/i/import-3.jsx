import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/u/umop0tbdx.css';
import '../../css/n/nkkfvfbmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="umop0tbdx"/><path class="nkkfvfbmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-3"} {...others} />);
}

export default Component;
