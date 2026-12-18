import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/msvmsub2l.css';
import '../../css/d/d82fiobhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="msvmsub2l"/><path class="d82fiobhl"/><line x1="11.25" x2="17" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fahrenheit"} {...others} />);
}

export default Component;
