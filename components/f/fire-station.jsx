import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmwzms-dy.css';
import '../../css/u/uq9y76b_h.css';
import '../../css/r/rphpf0b1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmwzms-dy"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="uq9y76b_h"/><line x1="6.5" x2="17.5" y1="18" y2="18"/><path class="rphpf0b1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fire-station"} {...others} />);
}

export default Component;
