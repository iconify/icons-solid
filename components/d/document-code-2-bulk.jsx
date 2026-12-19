import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_ao9tpdb.css';
import '../../css/c/cgq2p5jyr.css';
import '../../css/w/w7ved4bjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s_ao9tpdb"/><path clip-rule="evenodd" class="cgq2p5jyr"/><path class="w7ved4bjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-2-bulk"} {...others} />);
}

export default Component;
