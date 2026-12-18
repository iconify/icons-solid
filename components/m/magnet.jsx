import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rw4qb5qhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rw4qb5qhc"/><line x1="4" x2="8.5" y1="7.5" y2="7.5"/><line x1="15.5" x2="20" y1="7.5" y2="7.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:magnet"} {...others} />);
}

export default Component;
