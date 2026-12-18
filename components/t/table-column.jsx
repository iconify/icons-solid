import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rerb-ts6j.css';
import '../../css/o/o0dld5bgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rerb-ts6j"/><line x1="3" x2="9" y1="12" y2="12"/><line x1="15" x2="21" y1="12" y2="12"/><rect class="o0dld5bgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-column"} {...others} />);
}

export default Component;
