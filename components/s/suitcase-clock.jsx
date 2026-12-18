import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ol6a7ccpa.css';
import '../../css/x/x8h-9fbzo.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ol6a7ccpa"/><line x1="9.5" x2="9.5" y1="10" y2="16"/><path class="x8h-9fbzo"/><line x1="8.5" x2="8.5" y1="19.5" y2="21"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:suitcase-clock"} {...others} />);
}

export default Component;
