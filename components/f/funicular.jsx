import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1ldhql8u.css';
import '../../css/f/ftwc-119v.css';
import '../../css/p/p1uv79bxg.css';
import '../../css/p/pd0l9uvxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="20.75" y2="10"/><path class="c1ldhql8u"/><path class="ftwc-119v"/><circle class="p1uv79bxg"/><circle class="pd0l9uvxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:funicular"} {...others} />);
}

export default Component;
