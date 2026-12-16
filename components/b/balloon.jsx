import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lcb2wwwpz.css';
import '../../css/c/cjm9wmbcg.css';
import '../../css/q/q87igekhk.css';
import '../../css/z/zebzqgbyu.css';
import '../../css/q/qv139cc6u.css';
import '../../css/h/hr-wz75il.css';
import '../../css/r/rzdzqknmw.css';
import '../../css/g/gje9wb5vb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="lcb2wwwpz"/><path class="cjm9wmbcg"/><path class="q87igekhk wm-shine"/><path class="wm-k zebzqgbyu"/><path class="qv139cc6u wm-a"/><path class="hr-wz75il"/><path class="rzdzqknmw"/><path class="gje9wb5vb wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:balloon"} {...others} />);
}

export default Component;
