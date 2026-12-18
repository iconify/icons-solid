import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cc3b-fdfh.css';
import '../../css/u/uw-5_75mq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cc3b-fdfh"/><path class="uw-5_75mq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-line-dollar"} {...others} />);
}

export default Component;
