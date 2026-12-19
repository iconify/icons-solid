import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvhl10b8k.css';
import '../../css/k/kfu4l8bwt.css';
import '../../css/w/wm233zu6l.css';
import '../../css/a/a2xm99b6k.css';
import '../../css/t/t59ifd-rr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xvhl10b8k"/><path class="kfu4l8bwt"/><path class="wm233zu6l"/><path class="a2xm99b6k"/><path class="t59ifd-rr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crop-twotone"} {...others} />);
}

export default Component;
