import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/schz7hwal.css';
import '../../css/k/kjl36sytw.css';
import '../../css/y/ye5vtqb_e.css';
import '../../css/e/e-y1m0oan.css';
import '../../css/k/ktvp9qb_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="schz7hwal wm-k"/><path class="kjl36sytw wm-a"/><path class="wm-shadow ye5vtqb_e"/><path class="e-y1m0oan wm-k"/><path class="ktvp9qb_z wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pear-engrave"} {...others} />);
}

export default Component;
