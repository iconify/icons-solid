import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xb0giubxc.css';
import '../../css/n/njjxklfjm.css';
import '../../css/x/xe4wxcctq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xb0giubxc"/><line x1="9" x2="20" y1="9.5" y2="7.5"/><circle class="njjxklfjm"/><circle class="xe4wxcctq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:music"} {...others} />);
}

export default Component;
