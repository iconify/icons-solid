import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/riw66n7ac.css';
import '../../css/g/gk7witbhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="riw66n7ac"/><line x1="7" x2="10.5" y1="11.5" y2="15"/><line x1="10.5" x2="7" y1="11.5" y2="15"/><path class="gk7witbhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:remote-wipe"} {...others} />);
}

export default Component;
