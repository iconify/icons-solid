import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gn07din0d.css';
import '../../css/m/mze-bqfuu.css';
import '../../css/z/zck52msyi.css';
import '../../css/f/fi28h1bqy.css';
import '../../css/o/ofev1rt6x.css';
import '../../css/v/vwru-p0yt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gn07din0d"/><path class="mze-bqfuu"/><path class="zck52msyi"/><path class="fi28h1bqy"/><path class="ofev1rt6x"/><path class="vwru-p0yt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip-horizontal"} {...others} />);
}

export default Component;
