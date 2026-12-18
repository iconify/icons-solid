import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mohiuw25v.css';
import '../../css/e/e-3vsebqp.css';
import '../../css/c/c_kjylotm.css';
import '../../css/x/xq809ubmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mohiuw25v"/><path class="e-3vsebqp"/><path class="c_kjylotm"/><line x1="7.5" x2="7.5" y1="5.25" y2="9.75"/><path class="xq809ubmo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:send-to-back"} {...others} />);
}

export default Component;
