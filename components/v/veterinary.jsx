import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_ebvbbwb.css';
import '../../css/k/kkvio9bff.css';
import '../../css/i/ia1e9da6s.css';
import '../../css/n/n1u7ed7tj.css';
import '../../css/p/p8u512bfc.css';
import '../../css/a/a2_3wvrkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_ebvbbwb"/><circle class="kkvio9bff"/><circle class="ia1e9da6s"/><circle class="n1u7ed7tj"/><circle class="p8u512bfc"/><path class="a2_3wvrkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:veterinary"} {...others} />);
}

export default Component;
