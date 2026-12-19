import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xffb0pbvs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/w/wziylnqee.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/r/rqf8ly68e.css';
import '../../css/z/zz34i0viy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xffb0pbvs"/><g class="n52mgrb1s"><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/></g><path class="wziylnqee"/><g class="fj-6xh4wb"><path class="rqf8ly68e"/><path class="zz34i0viy"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-remove-twotone"} {...others} />);
}

export default Component;
