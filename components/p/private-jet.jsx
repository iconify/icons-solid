import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o6_8v3bob.css';
import '../../css/l/l33-1r_hv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o6_8v3bob"/><rect class="l33-1r_hv"/><line x1="17.5" x2="19.25" y1="11.75" y2="11.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:private-jet"} {...others} />);
}

export default Component;
