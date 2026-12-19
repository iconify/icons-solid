import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_k2bdccx.css';
import '../../css/n/nnxb4bbzl.css';
import '../../css/r/rsxmkuf-w.css';
import '../../css/r/rfg9sihol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_k2bdccx"/><path class="nnxb4bbzl"/><path class="rsxmkuf-w"/><path class="rfg9sihol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-trend-up-broken"} {...others} />);
}

export default Component;
