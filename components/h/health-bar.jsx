import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqtum4bqm.css';
import '../../css/s/sdsgqds2j.css';
import '../../css/u/uug_0kl4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jqtum4bqm"/><rect class="sdsgqds2j"/><path class="uug_0kl4d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:health-bar"} {...others} />);
}

export default Component;
