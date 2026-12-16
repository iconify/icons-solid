import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dhjbm9b3j.css';
import '../../css/p/pvulrm02j.css';
import '../../css/a/ac0ekpbde.css';
import '../../css/f/f06act5ss.css';
import '../../css/i/iwwo0da4r.css';
import '../../css/n/nkk9_acxa.css';
import '../../css/x/xelvoxhbi.css';
import '../../css/x/xkxz9jhek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dhjbm9b3j"/><path class="pvulrm02j"/><path class="ac0ekpbde wm-shine"/><path class="f06act5ss wm-k"/><path class="iwwo0da4r wm-a"/><path class="nkk9_acxa"/><path class="xelvoxhbi"/><path class="wm-shine xkxz9jhek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mountain-snow"} {...others} />);
}

export default Component;
