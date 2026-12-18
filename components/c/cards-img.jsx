import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f78_vczaf.css';
import '../../css/u/uo0zprt8n.css';
import '../../css/a/afy0j17ha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f78_vczaf"/><path class="uo0zprt8n"/><path class="afy0j17ha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cards-img"} {...others} />);
}

export default Component;
