import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzf-4bvyu.css';
import '../../css/x/x0ed1euan.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qzf-4bvyu"/><line x1="18" x2="18" y1="10" y2="3.5"/><path class="x0ed1euan"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:uptime"} {...others} />);
}

export default Component;
