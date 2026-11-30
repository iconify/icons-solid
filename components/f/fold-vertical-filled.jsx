import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ycu-6z_8o.css';
import '../../css/x/xt72ifbhe.css';
import '../../css/h/hf617yxtt.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/z/ztw2dqdqa.css';
import '../../css/l/lu4cxrb3u.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGcrfguean" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ycu-6z_8o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xt72ifbhe"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hf617yxtt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hj3tvme5p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zypd6obgf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cl4g72wih"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ztw2dqdqa"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lu4cxrb3u"/></g></mask><rect mask="url(#SVGcrfguean)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fold-vertical-filled"} {...others} />);
}

export default Component;
