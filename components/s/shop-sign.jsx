import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/opdt7cq1p.css';
import '../../css/o/o20m27brx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="3.5" y1="3" y2="9"/><line x1="3.5" x2="20" y1="5" y2="5"/><line x1="8.5" x2="8.5" y1="5" y2="9"/><line x1="17" x2="17" y1="5" y2="9"/><rect class="opdt7cq1p"/><path class="o20m27brx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shop-sign"} {...others} />);
}

export default Component;
