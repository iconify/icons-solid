import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vemkwm-0n.css';
import '../../css/s/se-281b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vemkwm-0n"/><line x1="9" x2="15" y1="7" y2="7"/><line x1="9" x2="15" y1="10.5" y2="10.5"/><circle class="se-281b6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:computer-tower"} {...others} />);
}

export default Component;
