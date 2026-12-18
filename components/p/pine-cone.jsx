import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/epk5f1bqk.css';
import '../../css/q/qiwfqpb4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="epk5f1bqk"/><line x1="12" x2="12" y1="4.5" y2="2.75"/><path class="qiwfqpb4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pine-cone"} {...others} />);
}

export default Component;
