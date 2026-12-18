import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_ydivxhx.css';
import '../../css/n/ndyd_sqle.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w_ydivxhx"/><line x1="12" x2="12" y1="2.75" y2="6.75"/><path class="ndyd_sqle"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spinning-top"} {...others} />);
}

export default Component;
