import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pjy2_uo1h.css';
import '../../css/z/zgt1prbul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pjy2_uo1h"/><rect class="zgt1prbul"/><line x1="9.5" x2="14.5" y1="11.5" y2="11.5"/><line x1="12" x2="12" y1="15" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:display-cable"} {...others} />);
}

export default Component;
