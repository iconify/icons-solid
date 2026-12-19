import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j525f9b_o.css';
import '../../css/t/t6liu3b2r.css';
import '../../css/n/n6odbjb2e.css';
import '../../css/b/bjqu0zjhh.css';
import '../../css/z/zup5_zxcl.css';
import '../../css/f/fp6g2sn5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j525f9b_o"/><path class="t6liu3b2r"/><path class="n6odbjb2e"/><path class="bjqu0zjhh"/><path class="zup5_zxcl"/><path class="fp6g2sn5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-cross-outline"} {...others} />);
}

export default Component;
