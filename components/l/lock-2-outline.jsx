import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a7d7mhb_u.css';
import '../../css/s/smjj432tj.css';
import '../../css/n/nthxl6b0m.css';
import '../../css/j/j-_on-blp.css';
import '../../css/m/muumctpkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a7d7mhb_u"/><path class="smjj432tj"/><path class="nthxl6b0m"/><path class="j-_on-blp"/><path class="muumctpkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-2-outline"} {...others} />);
}

export default Component;
