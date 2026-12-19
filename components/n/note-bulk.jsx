import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/ws8h60xhx.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ws8h60xhx"/><path class="ry34b0v8g"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-bulk"} {...others} />);
}

export default Component;
