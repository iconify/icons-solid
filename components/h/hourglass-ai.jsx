import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz5q2ewxm.css';
import '../../css/t/t-bk_fwma.css';
import '../../css/y/ywvvmfb8x.css';
import '../../css/l/l5skbk4au.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vz5q2ewxm"/><path class="t-bk_fwma"/><path class="ywvvmfb8x"/><path class="l5skbk4au"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hourglass-ai"} {...others} />);
}

export default Component;
