import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q4uyof01i.css';
import '../../css/c/cg7h1gb8u.css';
import '../../css/q/qxjtcybko.css';
import '../../css/m/mhut44cuc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="q4uyof01i wm-k"/><path class="cg7h1gb8u wm-a"/><path class="qxjtcybko wm-k"/><path class="mhut44cuc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:undo-2-sketch"} {...others} />);
}

export default Component;
