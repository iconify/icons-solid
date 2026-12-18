import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9r90r4hz.css';
import '../../css/e/e50dicd-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u9r90r4hz"/><path class="e50dicd-b"/><line x1="11" x2="16" y1="8" y2="8"/><line x1="11" x2="14" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:script"} {...others} />);
}

export default Component;
