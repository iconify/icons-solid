import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ycu-6z_8o.css';
import '../../css/x/xt72ifbhe.css';
import '../../css/h/hf617yxtt.css';
import '../../css/h/hj3tvme5p.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';
import '../../css/z/ztw2dqdqa.css';
import '../../css/l/lu4cxrb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ycu-6z_8o"/><path class="xt72ifbhe"/><path class="hf617yxtt"/><path class="hj3tvme5p"/><path class="zypd6obgf"/><path class="cl4g72wih"/><path class="ztw2dqdqa"/><path class="lu4cxrb3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fold-vertical"} {...others} />);
}

export default Component;
