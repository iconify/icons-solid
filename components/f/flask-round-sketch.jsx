import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pyh20gbdb.css';
import '../../css/s/si-xkyz5a.css';
import '../../css/o/of70-yq6u.css';
import '../../css/c/cj3da2b_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pyh20gbdb"/><path class="si-xkyz5a wm-k"/><path class="of70-yq6u wm-k"/><path class="cj3da2b_c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flask-round-sketch"} {...others} />);
}

export default Component;
