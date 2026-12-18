import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/p/p24axl-hn.css';
import '../../css/i/ifsofsb8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uru0ifjob"/><circle class="p24axl-hn"/><line x1="11.75" x2="16.5" y1="7.5" y2="7.5"/><path class="ifsofsb8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:post-plus"} {...others} />);
}

export default Component;
