import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m53i5qbjy.css';
import '../../css/f/fqfqdr20t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="10.5" x2="21" y1="9.75" y2="8.25"/><path class="m53i5qbjy"/><line x1="19.5" x2="19.5" y1="13.5" y2="20.75"/><path class="fqfqdr20t"/><line x1="9.5" x2="19.5" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:school-desk"} {...others} />);
}

export default Component;
