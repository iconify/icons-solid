import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ojpz3cbsj.css';
import '../../css/g/gq8fb1bgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ojpz3cbsj"/><line x1="7.5" x2="7.5" y1="2.75" y2="21.25"/><path class="gq8fb1bgz"/><line x1="10.5" x2="16" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:travel-journal"} {...others} />);
}

export default Component;
