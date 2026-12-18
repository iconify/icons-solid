import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyru-qb_q.css';
import '../../css/w/w-8gjwb8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jyru-qb_q"/><line x1="9" x2="15" y1="9.5" y2="9.5"/><path class="w-8gjwb8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jackhammer"} {...others} />);
}

export default Component;
