import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nmm3mw26j.css';
import '../../css/h/hq1isob2t.css';
import '../../css/t/tb6h9obvr.css';
import '../../css/u/u879i1a8m.css';
import '../../css/b/bk3ygvbwk.css';
import '../../css/h/hai88lqom.css';
import '../../css/n/n7h-ojb2f.css';
import '../../css/g/gu49gxxqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nmm3mw26j"/><path class="hq1isob2t"/><path class="tb6h9obvr"/><path class="u879i1a8m wm-shine"/><path class="bk3ygvbwk wm-k"/><path class="hai88lqom wm-a"/><path class="n7h-ojb2f"/><path class="gu49gxxqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:castle"} {...others} />);
}

export default Component;
