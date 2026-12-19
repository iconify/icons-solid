import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-7y80_hs.css';
import '../../css/s/s8jw6hbyz.css';
import '../../css/p/pm3yk0byw.css';
import '../../css/j/jgpcx2bxn.css';
import '../../css/e/easaxhbgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f-7y80_hs"/><path class="s8jw6hbyz"/><path class="pm3yk0byw"/><path class="jgpcx2bxn"/><path class="easaxhbgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blur"} {...others} />);
}

export default Component;
