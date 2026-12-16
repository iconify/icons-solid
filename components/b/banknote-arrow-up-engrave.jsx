import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ii8lase3o.css';
import '../../css/p/psxrhwb5w.css';
import '../../css/e/eic-wel7v.css';
import '../../css/p/pz8uhfrvw.css';
import '../../css/a/amvcx3b0h.css';
import '../../css/b/bpbsxoi3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ii8lase3o wm-k"/><path class="psxrhwb5w wm-s"/><path class="eic-wel7v wm-shadow"/><path class="pz8uhfrvw wm-k"/><path class="amvcx3b0h wm-a"/><path class="bpbsxoi3p wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:banknote-arrow-up-engrave"} {...others} />);
}

export default Component;
