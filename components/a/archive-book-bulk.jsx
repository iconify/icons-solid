import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l6fix4byb.css';
import '../../css/h/h0cbdlbtn.css';
import '../../css/k/k-dfvpuzz.css';
import '../../css/t/t4j7y8bop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l6fix4byb"/><path class="h0cbdlbtn"/><path class="k-dfvpuzz"/><path class="t4j7y8bop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-book-bulk"} {...others} />);
}

export default Component;
