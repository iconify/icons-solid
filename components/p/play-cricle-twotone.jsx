import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq6zoabhv.css';
import '../../css/n/nsrizibjh.css';
import '../../css/y/ycirk-oxg.css';
import '../../css/e/ev8j7cbio.css';
import '../../css/p/phnbafbfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qq6zoabhv"/><path class="nsrizibjh"/><path class="ycirk-oxg"/><path class="ev8j7cbio"/><path class="phnbafbfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-cricle-twotone"} {...others} />);
}

export default Component;
