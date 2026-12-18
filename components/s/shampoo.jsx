import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gx1pj4l5p.css';
import '../../css/d/dvzrrbx0z.css';
import '../../css/s/sqj-z4bqw.css';
import '../../css/v/vtafy-bzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gx1pj4l5p"/><path class="dvzrrbx0z"/><circle class="sqj-z4bqw"/><circle class="vtafy-bzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shampoo"} {...others} />);
}

export default Component;
