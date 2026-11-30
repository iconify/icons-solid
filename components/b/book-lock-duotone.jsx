import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cx_zkuo6b.css';
import '../../css/n/n476og1pi.css';
import '../../css/y/ywyq3_fct.css';
import '../../css/f/foyo36boe.css';
import '../../css/r/rnowmjbsd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cx_zkuo6b"/><path class="n476og1pi"/><path class="ywyq3_fct"/><path class="foyo36boe"/><path class="rnowmjbsd"/><path class="n476og1pi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-lock-duotone"} {...others} />);
}

export default Component;
