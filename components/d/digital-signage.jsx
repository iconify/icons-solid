import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pkxqlloxb.css';
import '../../css/o/o224uh4tz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pkxqlloxb"/><line x1="9" x2="15" y1="7.5" y2="7.5"/><line x1="9" x2="13" y1="11" y2="11"/><path class="o224uh4tz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:digital-signage"} {...others} />);
}

export default Component;
