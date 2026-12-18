import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j_r4jnijj.css';
import '../../css/x/x4__ii-bj.css';
import '../../css/w/wxirwvbtx.css';
import '../../css/q/qjuw1jbqw.css';
import '../../css/z/zvj_97bct.css';
import '../../css/i/i89hwxbhf.css';
import '../../css/w/wlmj1mbkl.css';
import '../../css/x/xum6a6-0p.css';
import '../../css/g/gebuvv1qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j_r4jnijj"/><path class="x4__ii-bj"/><path class="wxirwvbtx"/><path class="qjuw1jbqw"/><path class="zvj_97bct"/><path class="i89hwxbhf"/><path class="wlmj1mbkl"/><path class="xum6a6-0p"/><path class="gebuvv1qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-medium"} {...others} />);
}

export default Component;
