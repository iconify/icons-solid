import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/woxpoacbr.css';
import '../../css/n/ncds9fbfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="woxpoacbr"/><path class="ncds9fbfl"/><line x1="7.5" x2="9" y1="8.27" y2="11.37"/><line x1="11.25" x2="12.75" y1="8.27" y2="11.37"/><line x1="15" x2="16.5" y1="8.27" y2="11.37"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sushi"} {...others} />);
}

export default Component;
