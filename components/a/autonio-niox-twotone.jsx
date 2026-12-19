import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/x/xd-ya1b9p.css';
import '../../css/j/ja1dki4vv.css';
import '../../css/v/v5ys1mb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="xd-ya1b9p"/><path class="ja1dki4vv"/><path class="v5ys1mb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:autonio-niox-twotone"} {...others} />);
}

export default Component;
