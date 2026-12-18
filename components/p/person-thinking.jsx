import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yitct_buo.css';
import '../../css/h/hr_b7zbei.css';
import '../../css/w/w5eydcbfa.css';
import '../../css/v/vtgmssb4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="yitct_buo"/><path class="hr_b7zbei"/><circle class="w5eydcbfa"/><circle class="vtgmssb4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-thinking"} {...others} />);
}

export default Component;
