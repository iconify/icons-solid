import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9h07_bvz.css';
import '../../css/a/al29mrbzj.css';
import '../../css/s/s29h-0c9n.css';
import '../../css/d/df--_gb5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s9h07_bvz"/><line x1="3" x2="17" y1="10" y2="10"/><path class="al29mrbzj"/><rect class="s29h-0c9n"/><path class="df--_gb5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:global-shipping"} {...others} />);
}

export default Component;
