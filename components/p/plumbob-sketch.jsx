import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a8yervbef.css';
import '../../css/o/ocsc2fb7j.css';
import '../../css/z/zyzndac2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="a8yervbef wm-k"/><path class="ocsc2fb7j wm-k"/><path class="wm-a zyzndac2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:plumbob-sketch"} {...others} />);
}

export default Component;
