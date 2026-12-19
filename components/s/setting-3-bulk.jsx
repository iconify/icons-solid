import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/y/yrr6fda2q.css';
import '../../css/e/edoqglozm.css';
import '../../css/b/b4nw8q7qn.css';
import '../../css/l/lw8kxf6zf.css';
import '../../css/t/testcrbgf.css';
import '../../css/o/ozjxgnb2b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="yrr6fda2q"/><path class="edoqglozm"/><path class="b4nw8q7qn"/><path class="lw8kxf6zf"/><path class="testcrbgf"/><path class="ozjxgnb2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-3-bulk"} {...others} />);
}

export default Component;
