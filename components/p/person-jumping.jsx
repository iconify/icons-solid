import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vwv921b0x.css';
import '../../css/m/mq7trycxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vwv921b0x"/><path class="mq7trycxd"/><line x1="5" x2="19" y1="21.25" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-jumping"} {...others} />);
}

export default Component;
