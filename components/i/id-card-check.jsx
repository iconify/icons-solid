import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/t/ta39h8tvh.css';
import '../../css/l/ltdle-vuv.css';
import '../../css/q/qle0_7k_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kydrvza-i"/><circle class="ta39h8tvh"/><path class="ltdle-vuv"/><line x1="13.25" x2="13.25" y1="7.75" y2="11.25"/><path class="qle0_7k_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:id-card-check"} {...others} />);
}

export default Component;
