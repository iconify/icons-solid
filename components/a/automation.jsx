import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dna8n5b6m.css';
import '../../css/h/hzk47gbnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dna8n5b6m"/><path class="hzk47gbnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:automation"} {...others} />);
}

export default Component;
