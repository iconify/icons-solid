import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fng6irbns.css';
import '../../css/d/dqe059bxv.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/geeqrj_mp.css';
import '../../css/i/if4hh1w7o.css';
import '../../css/t/tkaihvtqj.css';
import '../../css/z/zbmkc-blm.css';
import '../../css/e/eyf_pfnsa.css';
import '../../css/u/u9j85waum.css';
import '../../css/y/ykee6cuzz.css';
import '../../css/i/i6-44j0yb.css';

const viewBox = {"width":24,"height":24};
const content = `<mask id="SVGvwWWtdrD" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="dqe059bxv"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGvwWWtdrD)"><path class="geeqrj_mp"/></g><path class="if4hh1w7o"/><path class="tkaihvtqj"/><path class="zbmkc-blm"/><path class="eyf_pfnsa"/><path class="u9j85waum"/><path class="ykee6cuzz"/><path class="i6-44j0yb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bug-bold"} {...others} />);
}

export default Component;
