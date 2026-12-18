import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iz_pqlzjt.css';
import '../../css/z/z8n_z-whs.css';
import '../../css/r/r_8k10bal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iz_pqlzjt"/><line x1="3" x2="21" y1="4.5" y2="4.5"/><line x1="3" x2="15" y1="19.5" y2="19.5"/><path class="z8n_z-whs"/><circle class="r_8k10bal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:breakpoint-conditional"} {...others} />);
}

export default Component;
