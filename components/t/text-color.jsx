import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd0wcmbxx.css';
import '../../css/m/mp70m5fqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zd0wcmbxx"/><line x1="7.83" x2="16.17" y1="11.5" y2="11.5"/><rect class="mp70m5fqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-color"} {...others} />);
}

export default Component;
