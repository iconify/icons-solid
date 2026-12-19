import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a467w8ixf.css';
import '../../css/w/w7yr7nbkq.css';
import '../../css/y/ysnhxdbnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a467w8ixf"/><path class="w7yr7nbkq"/><path class="ysnhxdbnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-previous-bulk"} {...others} />);
}

export default Component;
