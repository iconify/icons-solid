import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dwz-49kwt.css';
import '../../css/c/cmf_8kuen.css';
import '../../css/q/q6yonubkm.css';
import '../../css/s/sv_lxxbyn.css';
import '../../css/p/pjxnieb4l.css';
import '../../css/i/iixlmtmun.css';
import '../../css/o/odynzk8lk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dwz-49kwt"/><path class="cmf_8kuen"/><path class="q6yonubkm"/></g><path class="sv_lxxbyn"/><path class="pjxnieb4l"/><path class="iixlmtmun"/><path class="odynzk8lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-remove-duotone"} {...others} />);
}

export default Component;
