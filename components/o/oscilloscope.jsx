import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/z/zaw3utqzg.css';
import '../../css/q/qffnd510k.css';
import '../../css/x/xyr_tmbbr.css';
import '../../css/m/mc3_lppyc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rtum2dbvw"/><rect class="zaw3utqzg"/><path class="qffnd510k"/><circle class="xyr_tmbbr"/><circle class="mc3_lppyc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oscilloscope"} {...others} />);
}

export default Component;
