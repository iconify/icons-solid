import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1y3hcchc.css';
import '../../css/f/f7_botbqn.css';
import '../../css/t/tc7zqqbrt.css';
import '../../css/h/h4axlfo3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="c1y3hcchc"/><path class="f7_botbqn"/><rect class="tc7zqqbrt"/><line x1="16" x2="16" y1="10.25" y2="20.75"/><path class="h4axlfo3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mascara"} {...others} />);
}

export default Component;
