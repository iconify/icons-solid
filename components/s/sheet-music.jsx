import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh2ud6bia.css';
import '../../css/r/rpiybcbcp.css';
import '../../css/e/enf1qubqi.css';
import '../../css/m/m2uwvwq2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="7.5" y2="7.5"/><path class="dh2ud6bia"/><circle class="rpiybcbcp"/><circle class="enf1qubqi"/><path class="m2uwvwq2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sheet-music"} {...others} />);
}

export default Component;
