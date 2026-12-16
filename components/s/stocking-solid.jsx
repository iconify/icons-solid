import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uvn0uhbdl.css';
import '../../css/j/j07w2rb6s.css';
import '../../css/q/qfmmz86zd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uvn0uhbdl wm-k"/><path class="j07w2rb6s wm-k"/><path class="qfmmz86zd wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:stocking-solid"} {...others} />);
}

export default Component;
