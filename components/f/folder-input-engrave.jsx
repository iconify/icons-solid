import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uibf-ib8z.css';
import '../../css/a/abmo1xb9m.css';
import '../../css/l/ll4a8obaj.css';
import '../../css/q/q2nddvb4y.css';
import '../../css/u/uv8u97b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="uibf-ib8z wm-k"/><path class="abmo1xb9m wm-a"/><path class="ll4a8obaj wm-shadow"/><path class="q2nddvb4y wm-k"/><path class="uv8u97b6h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-input-engrave"} {...others} />);
}

export default Component;
