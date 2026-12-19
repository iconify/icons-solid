import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7d7mhb_u.css';
import '../../css/g/ge4-jp9_l.css';
import '../../css/s/smjj432tj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a7d7mhb_u"/><path class="ge4-jp9_l"/><path class="smjj432tj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-outline"} {...others} />);
}

export default Component;
