import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cidv6kboi.css';
import '../../css/r/rgmk4y02q.css';
import '../../css/a/abpbqzb9d.css';
import '../../css/c/c7pashb-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="cidv6kboi"/><path class="rgmk4y02q"/><circle class="abpbqzb9d"/><line x1="10.5" x2="16.5" y1="13.5" y2="13.5"/><circle class="c7pashb-o"/><line x1="10.5" x2="15" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:syllabus"} {...others} />);
}

export default Component;
