import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/ffxtue90x.css';
import '../../css/d/dcilmubrm.css';
import '../../css/e/eqz2m1bdn.css';
import '../../css/q/q0oqe7b3b.css';
import '../../css/g/gfo-cabrf.css';
import '../../css/e/euc63wboc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ffxtue90x"/><path class="dcilmubrm"/><path class="eqz2m1bdn"/><path class="q0oqe7b3b"/><path class="gfo-cabrf"/><path class="euc63wboc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coffee-bulk"} {...others} />);
}

export default Component;
