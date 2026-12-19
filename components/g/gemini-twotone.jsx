import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5cy-rbvm.css';
import '../../css/l/lhg912b7d.css';
import '../../css/t/t69otlbxx.css';
import '../../css/p/pwlh_-bkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b5cy-rbvm"/><path class="lhg912b7d"/><path class="t69otlbxx"/><path class="pwlh_-bkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-twotone"} {...others} />);
}

export default Component;
