import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6wrr3byh.css';
import '../../css/z/zmhvp7uno.css';
import '../../css/h/hoa5qk37k.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/a/aj5ossb-i.css';
import '../../css/u/ukbr30wne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p6wrr3byh"/><path class="zmhvp7uno"/><path class="hoa5qk37k"/><path class="e5v3e4b4n"/><path class="aj5ossb-i"/><path class="ukbr30wne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-pull-request-2"} {...others} />);
}

export default Component;
