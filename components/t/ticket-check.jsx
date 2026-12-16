import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w4u9oyjyn.css';
import '../../css/w/wr14u7bxy.css';
import '../../css/w/wffx3zjro.css';
import '../../css/n/nzdk-8bxr.css';
import '../../css/v/vvu4z4b5h.css';
import '../../css/b/b2ntg-nzl.css';
import '../../css/f/f3u5brbxv.css';
import '../../css/b/b-z92i7ed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w4u9oyjyn wm-k"/><path class="wm-k wr14u7bxy"/><path class="wffx3zjro wm-k"/><path class="nzdk-8bxr wm-k"/><path class="vvu4z4b5h wm-shine"/><path class="b2ntg-nzl wm-s"/><path class="f3u5brbxv wm-s"/><path class="b-z92i7ed wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:ticket-check"} {...others} />);
}

export default Component;
