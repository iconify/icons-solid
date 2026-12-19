import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/g/gclu2-bdk.css';
import '../../css/y/ygib7jb0d.css';
import '../../css/t/t213ldbam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="cuyn6tgcc"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="gclu2-bdk"/></g><path class="ygib7jb0d"/><path class="t213ldbam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:git-branch-bold"} {...others} />);
}

export default Component;
