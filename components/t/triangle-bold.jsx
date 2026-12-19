import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a03-bpbht.css';
import '../../css/g/grpzuwbzc.css';
import '../../css/n/ndy6jcfbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a03-bpbht"/><path class="grpzuwbzc"/><path class="ndy6jcfbf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-bold"} {...others} />);
}

export default Component;
