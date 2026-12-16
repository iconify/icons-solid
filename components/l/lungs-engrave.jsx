import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jf7--db-z.css';
import '../../css/a/afn5ef3my.css';
import '../../css/p/phomx3h5b.css';
import '../../css/q/q9cu3vu_g.css';
import '../../css/p/pxeuh29up.css';
import '../../css/o/or28_2bkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jf7--db-z wm-k"/><path class="afn5ef3my wm-a"/><path class="phomx3h5b wm-shadow"/><path class="q9cu3vu_g wm-k"/><path class="pxeuh29up wm-k"/><path class="or28_2bkn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lungs-engrave"} {...others} />);
}

export default Component;
