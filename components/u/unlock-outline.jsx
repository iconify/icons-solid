import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smjj432tj.css';
import '../../css/x/xjvdi2buy.css';
import '../../css/g/ge4-jp9_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="smjj432tj"/><path class="xjvdi2buy"/><path class="ge4-jp9_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlock-outline"} {...others} />);
}

export default Component;
