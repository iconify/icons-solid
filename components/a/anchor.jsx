import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xe53owbmy.css';
import '../../css/o/ow56_bcjc.css';
import '../../css/c/c0c74tfqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xe53owbmy"/><line x1="12" x2="12" y1="7" y2="20"/><path class="ow56_bcjc"/><line x1="8.5" x2="15.5" y1="10" y2="10"/><path class="c0c74tfqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anchor"} {...others} />);
}

export default Component;
