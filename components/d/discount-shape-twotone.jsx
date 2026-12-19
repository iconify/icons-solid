import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qi2g8yb0l.css';
import '../../css/t/t3ymkh-rq.css';
import '../../css/r/r6sgxfbrf.css';
import '../../css/y/y96oz7b2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qi2g8yb0l"/><path class="t3ymkh-rq"/><path class="r6sgxfbrf"/><path class="y96oz7b2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discount-shape-twotone"} {...others} />);
}

export default Component;
