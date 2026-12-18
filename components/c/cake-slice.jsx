import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dnblhqb8l.css';
import '../../css/b/b22rfdbej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dnblhqb8l"/><line x1="3.5" x2="20.5" y1="16.25" y2="16.25"/><circle class="b22rfdbej"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cake-slice"} {...others} />);
}

export default Component;
