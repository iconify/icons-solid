import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfv9hiq9m.css';
import '../../css/i/im0h5nifq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bfv9hiq9m"/><path class="im0h5nifq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-up-left"} {...others} />);
}

export default Component;
