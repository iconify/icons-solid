import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hiljn-9nf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iudsowf_a.css';
import '../../css/n/nneg-1bsh.css';
import '../../css/r/rzs_qcc-b.css';
import '../../css/d/dob9apdat.css';
import '../../css/i/it4iq9w6j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hiljn-9nf secondary"/><g class="dt0cm9dhy primary"><path class="iudsowf_a"/><path class="nneg-1bsh"/><path class="rzs_qcc-b"/><path class="dob9apdat"/><path class="it4iq9w6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:decimal-increase-duo"} {...others} />);
}

export default Component;
