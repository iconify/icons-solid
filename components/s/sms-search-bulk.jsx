import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6ru9_b2b.css';
import '../../css/z/zs550_bqu.css';
import '../../css/a/a_n6vsbda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p6ru9_b2b"/><path clip-rule="evenodd" class="zs550_bqu"/><path class="a_n6vsbda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-search-bulk"} {...others} />);
}

export default Component;
