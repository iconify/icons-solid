import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k661jqb5a.css';
import '../../css/f/f42437u2g.css';
import '../../css/o/oj2taompu.css';
import '../../css/w/w2d02fbjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k661jqb5a"/><path class="f42437u2g"/><path class="oj2taompu"/><path class="w2d02fbjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-lightning-outline"} {...others} />);
}

export default Component;
