import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nalx68bfg.css';
import '../../css/g/gx7jeib4r.css';
import '../../css/k/kaoheyeco.css';
import '../../css/m/m_j9izbhx.css';
import '../../css/t/t938i08jd.css';
import '../../css/y/yteennd0s.css';
import '../../css/q/qzegftbmj.css';
import '../../css/g/gbf7zcbus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nalx68bfg"/><path class="gx7jeib4r"/><path class="kaoheyeco wm-shine"/><path class="m_j9izbhx wm-k"/><path class="t938i08jd wm-a"/><path class="wm-s yteennd0s"/><path class="qzegftbmj"/><path class="gbf7zcbus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:stamp"} {...others} />);
}

export default Component;
