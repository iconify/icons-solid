import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dotlpr6_r.css';
import '../../css/u/upl4gxbrr.css';
import '../../css/k/kabd1zxah.css';
import '../../css/g/gi_ujfbym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dotlpr6_r"/><path class="upl4gxbrr wm-a"/><path class="kabd1zxah wm-k"/><path class="gi_ujfbym wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-key-sketch"} {...others} />);
}

export default Component;
