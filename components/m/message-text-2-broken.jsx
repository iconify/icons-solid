import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1dxnpbmk.css';
import '../../css/y/y6jd_9hdv.css';
import '../../css/u/u9ry8ekqp.css';
import '../../css/s/sp3brcchx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1dxnpbmk"/><path class="y6jd_9hdv"/><path class="u9ry8ekqp"/><path class="sp3brcchx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-text-2-broken"} {...others} />);
}

export default Component;
