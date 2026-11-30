import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/j/j-azhpbgb.css';
import '../../css/z/zfbf1lzhu.css';
import '../../css/j/jhb_q71nt.css';
import '../../css/p/pxlvembvd.css';
import '../../css/n/n0ia0abux.css';
import '../../css/u/uhxmdz5yj.css';
import '../../css/b/bq399ntue.css';
import '../../css/l/l_xf1jbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yvwbi-etd"/><path class="j-azhpbgb"/><path class="zfbf1lzhu"/><path class="jhb_q71nt"/><path class="pxlvembvd"/><path class="n0ia0abux"/><path class="uhxmdz5yj"/><path class="bq399ntue"/><path class="l_xf1jbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:asterism"} {...others} />);
}

export default Component;
