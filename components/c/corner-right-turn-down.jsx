import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqy4knbef.css';
import '../../css/f/f1-84lx1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xqy4knbef"/><path class="f1-84lx1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-right-turn-down"} {...others} />);
}

export default Component;
