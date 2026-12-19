import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dg33mi20g.css';
import '../../css/t/tk4h36tad.css';
import '../../css/i/i7y2axrpn.css';
import '../../css/j/jlvwuwbyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dg33mi20g"/><path class="tk4h36tad"/><path class="i7y2axrpn"/><path class="jlvwuwbyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-10-seconds"} {...others} />);
}

export default Component;
