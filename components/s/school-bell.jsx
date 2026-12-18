import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jbu54bb5l.css';
import '../../css/v/vaozj0b5q.css';
import '../../css/i/ijmleut5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jbu54bb5l"/><rect class="vaozj0b5q"/><path class="ijmleut5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:school-bell"} {...others} />);
}

export default Component;
