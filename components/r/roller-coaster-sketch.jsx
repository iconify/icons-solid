import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ii81l0b8h.css';
import '../../css/i/ipn5ckbgh.css';
import '../../css/r/r-n9oq4cm.css';
import '../../css/z/z0gn5jy0j.css';
import '../../css/x/xot_ambly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ii81l0b8h wm-k"/><path class="ipn5ckbgh wm-a"/><path class="r-n9oq4cm wm-k"/><path class="wm-a z0gn5jy0j"/><path class="wm-s xot_ambly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:roller-coaster-sketch"} {...others} />);
}

export default Component;
