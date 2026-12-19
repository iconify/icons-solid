import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3kuyjb1t.css';
import '../../css/x/x2ie0wbfr.css';
import '../../css/n/nzh---79b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p3kuyjb1t"/><path class="x2ie0wbfr"/><path class="nzh---79b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cards-bold"} {...others} />);
}

export default Component;
