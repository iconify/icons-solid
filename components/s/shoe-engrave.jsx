import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dbmf4dlgo.css';
import '../../css/f/fpk7nwl3w.css';
import '../../css/l/l693uebwl.css';
import '../../css/p/pt3g7kddl.css';
import '../../css/q/q--ezrwxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dbmf4dlgo wm-k"/><path class="fpk7nwl3w wm-a"/><path class="l693uebwl wm-shadow"/><path class="pt3g7kddl wm-k"/><path class="q--ezrwxt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shoe-engrave"} {...others} />);
}

export default Component;
