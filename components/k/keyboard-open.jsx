import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i10bpib3j.css';
import '../../css/k/knv057bvh.css';
import '../../css/y/y0-cvsbpf.css';
import '../../css/k/k8gt8ib7o.css';
import '../../css/b/b52nx7szf.css';
import '../../css/b/br5jn-cqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i10bpib3j"/><path class="knv057bvh"/><path class="y0-cvsbpf"/><path class="k8gt8ib7o"/><path class="b52nx7szf"/><path class="br5jn-cqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:keyboard-open"} {...others} />);
}

export default Component;
