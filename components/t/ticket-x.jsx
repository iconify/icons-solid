import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfwdj8b_f.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xfwdj8b_f"/><line x1="15" x2="15" y1="6" y2="7.5"/><path class="rzpg6dbgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ticket-x"} {...others} />);
}

export default Component;
