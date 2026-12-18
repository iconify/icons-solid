import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/alqqm9btc.css';
import '../../css/q/qdfs77brx.css';
import '../../css/g/gitdk9bqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="alqqm9btc"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><rect class="qdfs77brx"/><path class="gitdk9bqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:calendar-video"} {...others} />);
}

export default Component;
