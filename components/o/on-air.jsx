import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/h/hj0tggb9a.css';
import '../../css/d/dcgw77bis.css';
import '../../css/t/ty3s97b8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wjdxlc6cl"/><path class="hj0tggb9a"/><circle class="dcgw77bis"/><path class="ty3s97b8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:on-air"} {...others} />);
}

export default Component;
