import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpqrn7cnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qpqrn7cnj"/><line x1="7" x2="17" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="21"/><line x1="3" x2="21" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bundle"} {...others} />);
}

export default Component;
