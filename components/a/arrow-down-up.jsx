import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zpcwh0brf.css';
import '../../css/w/wvgrtba5u.css';
import '../../css/g/gv25n8q_n.css';
import '../../css/j/j012s0bcs.css';
import '../../css/i/iaa7x3bdq.css';
import '../../css/f/f8nei9b6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k zpcwh0brf"/><path class="wm-k wvgrtba5u"/><path class="gv25n8q_n wm-k"/><path class="j012s0bcs wm-a"/><path class="iaa7x3bdq wm-a"/><path class="f8nei9b6k wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:arrow-down-up"} {...others} />);
}

export default Component;
