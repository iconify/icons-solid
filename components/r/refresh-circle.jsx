import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/l/ln1sp2btn.css';
import '../../css/b/bcgk-l-8j.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/v/vpxhene9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="ln1sp2btn"/><path class="bcgk-l-8j"/><path class="ezb70ab4l"/><path class="vpxhene9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-circle"} {...others} />);
}

export default Component;
