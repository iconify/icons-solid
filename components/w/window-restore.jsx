import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rplulnbjg.css';
import '../../css/l/llp66obyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rplulnbjg"/><line x1="3" x2="16" y1="12.5" y2="12.5"/><path class="llp66obyn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:window-restore"} {...others} />);
}

export default Component;
