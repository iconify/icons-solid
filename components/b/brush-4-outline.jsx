import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mk5abybpu.css';
import '../../css/o/oyy-mbc3e.css';
import '../../css/i/ixgjqvbdp.css';
import '../../css/l/lchi3kbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mk5abybpu"/><path class="oyy-mbc3e"/><path class="ixgjqvbdp"/><path class="lchi3kbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-4-outline"} {...others} />);
}

export default Component;
