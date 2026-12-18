import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7fi6eb_o.css';
import '../../css/x/xc69u6dvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q7fi6eb_o"/><line x1="2.5" x2="21.5" y1="9.5" y2="9.5"/><line x1="6" x2="9" y1="15" y2="15"/><path class="xc69u6dvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:credit-card-unlock"} {...others} />);
}

export default Component;
