import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p9-lacccb.css';
import '../../css/a/a577cvbwn.css';
import '../../css/l/la1fecb1a.css';
import '../../css/g/gosn59tsu.css';
import '../../css/g/gtbmfcctz.css';
import '../../css/f/fkbxfnbau.css';
import '../../css/r/r1_yq1-rp.css';
import '../../css/e/eyp9e7sgf.css';
import '../../css/x/xk51oib4o.css';
import '../../css/z/z_32-1b6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p9-lacccb"/><path class="a577cvbwn wm-s"/><path class="la1fecb1a"/><path class="gosn59tsu wm-shine"/><path class="gtbmfcctz wm-k"/><path class="fkbxfnbau wm-a"/><path class="r1_yq1-rp wm-s"/><path class="eyp9e7sgf"/><path class="xk51oib4o"/><path class="wm-shine z_32-1b6q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-cog"} {...others} />);
}

export default Component;
