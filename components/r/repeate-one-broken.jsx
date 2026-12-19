import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxwcsrifi.css';
import '../../css/r/rexsipb3z.css';
import '../../css/w/w10b0abvg.css';
import '../../css/r/rop00yb1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qxwcsrifi"/><path class="rexsipb3z"/><path class="w10b0abvg"/><path class="rop00yb1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-one-broken"} {...others} />);
}

export default Component;
