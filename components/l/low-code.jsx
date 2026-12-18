import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbof9edgd.css';
import '../../css/d/dx4cwdvsn.css';
import '../../css/g/gas01mbse.css';
import '../../css/a/adc1ulbco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hbof9edgd"/><rect class="dx4cwdvsn"/><rect class="gas01mbse"/><path class="adc1ulbco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:low-code"} {...others} />);
}

export default Component;
