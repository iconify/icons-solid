import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qp9pfip5e.css';
import '../../css/s/slqszrbsp.css';
import '../../css/m/m19wn1bmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qp9pfip5e"/><path class="slqszrbsp"/><path class="m19wn1bmk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-twotone"} {...others} />);
}

export default Component;
