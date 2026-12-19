import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_e71_j5y.css';
import '../../css/z/zns36p_jg.css';
import '../../css/b/bawt9bcgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s_e71_j5y"/><path class="zns36p_jg"/><path class="bawt9bcgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-cross-outline"} {...others} />);
}

export default Component;
