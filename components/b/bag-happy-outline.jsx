import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y_0s0ovfe.css';
import '../../css/n/n6odbjb2e.css';
import '../../css/b/bjqu0zjhh.css';
import '../../css/z/zup5_zxcl.css';
import '../../css/b/bc6uvxq9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y_0s0ovfe"/><path class="n6odbjb2e"/><path class="bjqu0zjhh"/><path class="zup5_zxcl"/><path class="bc6uvxq9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-happy-outline"} {...others} />);
}

export default Component;
