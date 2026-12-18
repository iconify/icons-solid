import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9s-qg4op.css';
import '../../css/n/nue4381qy.css';
import '../../css/l/l5o_4r_st.css';
import '../../css/o/o1ytxaclq.css';
import '../../css/u/uakaqc0iv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m9s-qg4op"/><circle class="nue4381qy"/><path class="l5o_4r_st"/><circle class="o1ytxaclq"/><path class="uakaqc0iv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:family"} {...others} />);
}

export default Component;
