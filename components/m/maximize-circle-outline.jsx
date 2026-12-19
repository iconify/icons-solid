import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ufp2z7bzd.css';
import '../../css/k/k88thotvv.css';
import '../../css/p/psgpy-bwh.css';
import '../../css/x/xpvtpgbpm.css';
import '../../css/e/efjjo9oux.css';
import '../../css/e/e7jpjcclt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ufp2z7bzd"/><path class="k88thotvv"/><path class="psgpy-bwh"/><path class="xpvtpgbpm"/><path class="efjjo9oux"/><path class="e7jpjcclt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-circle-outline"} {...others} />);
}

export default Component;
