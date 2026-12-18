import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lovolfbtp.css';
import '../../css/f/f_vxhe72t.css';
import '../../css/q/q4jd1t3uj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lovolfbtp"/><path class="f_vxhe72t"/><line x1="9.75" x2="13" y1="10.25" y2="10.25"/><path class="q4jd1t3uj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blowtorch"} {...others} />);
}

export default Component;
