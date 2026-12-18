import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4ldq6w4m.css';
import '../../css/x/xkmn83glh.css';
import '../../css/x/xhckvp48j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t4ldq6w4m"/><path class="xkmn83glh"/><circle class="xhckvp48j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-step-into"} {...others} />);
}

export default Component;
