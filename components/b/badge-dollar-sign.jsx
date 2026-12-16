import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kqbf3sbdh.css';
import '../../css/l/l3hi_459j.css';
import '../../css/y/yxuubdc2h.css';
import '../../css/t/tsobx9dfv.css';
import '../../css/r/rjokupb6e.css';
import '../../css/e/ez6hcrbqw.css';
import '../../css/i/i_aqidgyh.css';
import '../../css/x/xfikhkb-f.css';
import '../../css/y/yywuhlbry.css';
import '../../css/j/jp_eb4j4h.css';
import '../../css/t/tnl9kcbsh.css';
import '../../css/k/ki513wjkl.css';
import '../../css/i/ijhb5tmgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kqbf3sbdh wm-shadow"/><path class="l3hi_459j wm-k"/><path class="wm-k yxuubdc2h"/><path class="tsobx9dfv wm-k"/><path class="rjokupb6e wm-k"/><path class="ez6hcrbqw wm-k"/><path class="i_aqidgyh wm-shine"/><path class="wm-a xfikhkb-f"/><path class="wm-a yywuhlbry"/><path class="jp_eb4j4h wm-a"/><path class="tnl9kcbsh wm-a"/><path class="ki513wjkl wm-a"/><path class="ijhb5tmgb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:badge-dollar-sign"} {...others} />);
}

export default Component;
