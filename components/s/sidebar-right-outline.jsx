import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/e/ehyj4rb2e.css';
import '../../css/z/z3ebfcbmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="ehyj4rb2e"/><path class="z3ebfcbmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-right-outline"} {...others} />);
}

export default Component;
