import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9xghfqa.css';
import '../../css/i/ifo9y3bwt.css';
import '../../css/y/y39qks2dx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae9xghfqa"/><path class="ifo9y3bwt"/><path class="y39qks2dx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-roll"} {...others} />);
}

export default Component;
