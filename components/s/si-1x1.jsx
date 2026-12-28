import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xq8pj81va.css';
import '../../css/t/t8iu1cbsc.css';
import '../../css/k/k1zf7bbgq.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/w/wsl0zdt_j.css';
import '../../css/b/bx59epbda.css';
import '../../css/j/j4se82bmb.css';
import '../../css/x/x23kqkbgg.css';
import '../../css/z/z87iodbnt.css';
import '../../css/p/pmkl4ylfr.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xq8pj81va"/><path class="t8iu1cbsc"/><path class="k1zf7bbgq"/><g class="nv9qcacyl"><path class="wsl0zdt_j"/><path class="bx59epbda"/><path class="j4se82bmb"/><path class="x23kqkbgg"/><path class="z87iodbnt"/><path class="pmkl4ylfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:si-1x1"} {...others} />);
}

export default Component;
