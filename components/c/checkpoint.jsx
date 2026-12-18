import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gr5w17u0x.css';
import '../../css/w/wm5yxpbnx.css';
import '../../css/g/g-pi7-1oe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gr5w17u0x"/><path class="wm5yxpbnx"/><line x1="11" x2="13" y1="14.5" y2="11.5"/><line x1="15.5" x2="17.5" y1="14.5" y2="11.5"/><line x1="5.75" x2="5.75" y1="10" y2="3.25"/><path class="g-pi7-1oe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:checkpoint"} {...others} />);
}

export default Component;
