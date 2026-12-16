import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hiy5hfs4d.css';
import '../../css/c/co8lk6u_k.css';
import '../../css/p/p6zr313sn.css';
import '../../css/l/l786bubhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hiy5hfs4d"/><path class="co8lk6u_k wm-a"/><path class="p6zr313sn wm-k"/><path class="l786bubhu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mic-2-sketch"} {...others} />);
}

export default Component;
