import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to0c2ub7t.css';
import '../../css/d/dtla2mdeu.css';
import '../../css/x/xd1m7x8hw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to0c2ub7t"><path class="dtla2mdeu"/><path class="xd1m7x8hw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"codex:indent"} {...others} />);
}

export default Component;
