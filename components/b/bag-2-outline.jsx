import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rhaf61jbm.css';
import '../../css/p/pc-ft9b2y.css';
import '../../css/i/i42wszcdc.css';
import '../../css/o/omoxcjbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rhaf61jbm"/><path class="pc-ft9b2y"/><path class="i42wszcdc"/><path class="omoxcjbdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-2-outline"} {...others} />);
}

export default Component;
