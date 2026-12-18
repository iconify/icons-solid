import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yc91_5l3c.css';
import '../../css/v/vgrjvfg8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yc91_5l3c"/><path class="vgrjvfg8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spell-book"} {...others} />);
}

export default Component;
