import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/skpzfqbih.css';
import '../../css/t/t6uhaqbmc.css';
import '../../css/j/j6t-0nbxp.css';
import '../../css/l/lh31or1ip.css';
import '../../css/p/pmbdxxevy.css';
import '../../css/s/see62jb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="skpzfqbih"/><path class="t6uhaqbmc wm-a"/><path class="j6t-0nbxp wm-s"/><path class="lh31or1ip wm-k"/><path class="pmbdxxevy wm-a"/><path class="see62jb1s wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cloud-moon-rain-sketch"} {...others} />);
}

export default Component;
