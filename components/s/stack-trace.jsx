import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjrimdb0k.css';
import '../../css/l/lg-lj_b5k.css';
import '../../css/q/qd_j5b9yf.css';
import '../../css/z/zfih_gpxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hjrimdb0k"/><rect class="lg-lj_b5k"/><rect class="qd_j5b9yf"/><path class="zfih_gpxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stack-trace"} {...others} />);
}

export default Component;
