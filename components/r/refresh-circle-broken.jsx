import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln1sp2btn.css';
import '../../css/q/q2rfthrts.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/c/ckaa0qb3t.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ln1sp2btn"/><path class="q2rfthrts"/><path class="ezb70ab4l"/><path class="ckaa0qb3t"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-circle-broken"} {...others} />);
}

export default Component;
