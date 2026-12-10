import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/l/lppcq15os.css';
import '../../css/p/pxs4cphfa.css';
import '../../css/s/s5co7sbnl.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="nv9qcacyl"><path class="lppcq15os"/><path class="pxs4cphfa"/><path class="s5co7sbnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cr-4x3"} {...others} />);
}

export default Component;
