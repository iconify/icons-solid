import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/geh1e67-l.css';
import '../../css/r/r6sjyactp.css';
import '../../css/s/s625zab_u.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="geh1e67-l"/><path class="r6sjyactp"/><path class="s625zab_u"/><path class="sp0wl-b6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stellar-xlm"} {...others} />);
}

export default Component;
