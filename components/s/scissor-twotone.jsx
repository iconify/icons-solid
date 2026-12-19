import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/heeb9jb5f.css';
import '../../css/l/lwbbgjbrd.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/y-tpoebrc.css';
import '../../css/z/zqgv8ybtd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="heeb9jb5f"/><path class="lwbbgjbrd"/><g class="n52mgrb1s"><path class="y-tpoebrc"/><path class="zqgv8ybtd"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-twotone"} {...others} />);
}

export default Component;
