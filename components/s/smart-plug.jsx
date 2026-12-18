import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7usvwbij.css';
import '../../css/w/w3c_g5ymu.css';
import '../../css/p/p-qvebc1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h7usvwbij"/><line x1="9" x2="9" y1="3" y2="7"/><line x1="15" x2="15" y1="3" y2="7"/><circle class="w3c_g5ymu"/><path class="p-qvebc1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-plug"} {...others} />);
}

export default Component;
