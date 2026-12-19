import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3zfd48ua.css';
import '../../css/o/oi4l7z0so.css';
import '../../css/x/xpa8exb9b.css';
import '../../css/q/qmrfq2pcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k3zfd48ua"/><path class="oi4l7z0so"/><path class="xpa8exb9b"/><path class="qmrfq2pcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-5-broken"} {...others} />);
}

export default Component;
