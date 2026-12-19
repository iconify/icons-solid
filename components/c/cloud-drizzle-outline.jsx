import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iz_hexbfk.css';
import '../../css/w/w3_l5b5dt.css';
import '../../css/g/gryyt9g_b.css';
import '../../css/b/b864nm11o.css';
import '../../css/g/g2l011r5v.css';
import '../../css/r/r3qulg2al.css';
import '../../css/j/js9f86xxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="iz_hexbfk"/><path class="w3_l5b5dt"/><path class="gryyt9g_b"/><path class="b864nm11o"/><path class="g2l011r5v"/><path class="r3qulg2al"/><path class="js9f86xxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-drizzle-outline"} {...others} />);
}

export default Component;
