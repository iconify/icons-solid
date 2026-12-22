import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hmaldubad.css';
import '../../css/b/bavm0mtdd.css';
import '../../css/v/vtnw7tbfd.css';
import '../../css/q/q6-a2ibli.css';
import '../../css/u/ugk_r_biz.css';
import '../../css/c/c6tzncbbc.css';
import '../../css/k/kai4anb1a.css';
import '../../css/a/a_uqisyps.css';
import '../../css/s/san5obrbv.css';
import '../../css/v/valameb_i.css';
import '../../css/f/fn0ncjb5v.css';
import '../../css/n/ne9wfjb6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="hmaldubad"/><path class="bavm0mtdd"/><path class="vtnw7tbfd"/><path class="q6-a2ibli"/><path class="ugk_r_biz"/><path class="c6tzncbbc"/><path class="kai4anb1a"/><path class="a_uqisyps"/><path class="san5obrbv"/><path class="valameb_i"/><path class="fn0ncjb5v"/><path class="ne9wfjb6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-cog"} {...others} />);
}

export default Component;
