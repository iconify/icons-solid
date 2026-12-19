import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/l/lg47l1-5i.css';
import '../../css/e/ezgx-ub4c.css';
import '../../css/z/zrqj0obvi.css';
import '../../css/n/nn1o1mb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="lg47l1-5i"/><path class="ezgx-ub4c"/><path class="zrqj0obvi"/><path class="nn1o1mb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-1-outline"} {...others} />);
}

export default Component;
