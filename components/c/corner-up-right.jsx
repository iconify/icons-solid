import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq_8n4bqv.css';
import '../../css/k/kf9g9pb8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qq_8n4bqv"/><path class="kf9g9pb8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-up-right"} {...others} />);
}

export default Component;
