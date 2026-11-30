import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4fsevb3w.css';
import '../../css/t/tcb07tbfx.css';
import '../../css/l/l-c5-mi2p.css';
import '../../css/z/ztcyv7h7c.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="s4fsevb3w"/><path class="tcb07tbfx"/><path class="l-c5-mi2p"/><path class="ztcyv7h7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rabbit"} {...others} />);
}

export default Component;
