import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iwyxde83g.css';
import '../../css/s/s_t80nbdk.css';
import '../../css/k/kujjlebrj.css';
import '../../css/l/ltuo5ubdi.css';
import '../../css/a/avyg8693c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="iwyxde83g"/><path class="s_t80nbdk wm-k"/><path class="kujjlebrj wm-a"/><path class="ltuo5ubdi wm-k"/><path class="avyg8693c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flower-2-sketch"} {...others} />);
}

export default Component;
