import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/czmon4bgq.css';
import '../../css/i/i-jjsgbfk.css';
import '../../css/r/ry9nf5bxs.css';
import '../../css/r/ru30sudvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="czmon4bgq"/><path class="i-jjsgbfk"/><circle class="ry9nf5bxs"/><path class="ru30sudvy"/><line x1="7.5" x2="12" y1="11.5" y2="11.5"/><line x1="7.5" x2="9.5" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:invoice-check"} {...others} />);
}

export default Component;
