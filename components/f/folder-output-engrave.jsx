import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yrmlvubho.css';
import '../../css/n/n152-gq6n.css';
import '../../css/x/xf3hjub1j.css';
import '../../css/n/n6_lqrb-h.css';
import '../../css/a/affsrbcja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k yrmlvubho"/><path class="n152-gq6n wm-a"/><path class="wm-shadow xf3hjub1j"/><path class="n6_lqrb-h wm-k"/><path class="affsrbcja wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-output-engrave"} {...others} />);
}

export default Component;
