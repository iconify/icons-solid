import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/ujnlwm-ha.css';
import '../../css/l/llqj8h4yq.css';
import '../../css/m/mzkczby5j.css';
import '../../css/z/zogg2acor.css';
import '../../css/n/ngurbubgb.css';
import '../../css/k/ksp4ymrfi.css';
import '../../css/c/cc8bd31wj.css';
import '../../css/n/n9de96brg.css';
import '../../css/v/vn59_jbgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ujnlwm-ha"/><path class="llqj8h4yq"/><path class="mzkczby5j"/><path class="zogg2acor"/><path class="ngurbubgb"/><path class="ksp4ymrfi"/><path class="cc8bd31wj"/><path class="n9de96brg"/><path class="vn59_jbgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-5"} {...others} />);
}

export default Component;
