import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nporhcc9l.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/z/zn7ws3ptl.css';
import '../../css/i/i6z4bnbgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nporhcc9l"/><g class="fj-6xh4wb"><path class="zn7ws3ptl"/><path class="i6z4bnbgg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-security-twotone"} {...others} />);
}

export default Component;
