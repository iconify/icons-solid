import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x35mcobse.css';
import '../../css/y/yx0zt_n4b.css';
import '../../css/r/rtfz8wbyz.css';
import '../../css/n/no5cetb9x.css';
import '../../css/i/it69fqbnp.css';
import '../../css/x/xbc472b4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x35mcobse"/><path class="yx0zt_n4b"/><path class="rtfz8wbyz"/><path class="no5cetb9x"/><path class="it69fqbnp"/><path class="xbc472b4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coffee-outline"} {...others} />);
}

export default Component;
