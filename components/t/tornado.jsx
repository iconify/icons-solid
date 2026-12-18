import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jj35v4lon.css';
import '../../css/y/y1y3arbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jj35v4lon"/><path class="y1y3arbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tornado"} {...others} />);
}

export default Component;
