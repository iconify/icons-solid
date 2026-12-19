import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5f4p0c8t.css';
import '../../css/j/jcoc5tbyn.css';
import '../../css/e/e7lwyebgf.css';
import '../../css/w/w3sbvxkyz.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x5f4p0c8t"/><path class="jcoc5tbyn"/><path class="e7lwyebgf"/><path class="w3sbvxkyz"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-circle-outline"} {...others} />);
}

export default Component;
