import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ojgruz7kq.css';
import '../../css/x/x1w5-yyzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ojgruz7kq"/><line x1="6.18" x2="21" y1="8.5" y2="8.5"/><path class="x1w5-yyzy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-window"} {...others} />);
}

export default Component;
