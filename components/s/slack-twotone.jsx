import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t-yz2w7ca.css';
import '../../css/c/ct0lekbsx.css';
import '../../css/e/ern39ybku.css';
import '../../css/p/p1p0sccri.css';
import '../../css/j/jhi_o5ioo.css';
import '../../css/v/vn-0anjrs.css';
import '../../css/v/vfur5-j8t.css';
import '../../css/r/rmb97ckzl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="t-yz2w7ca"/><path class="ct0lekbsx"/><path class="ern39ybku"/><path class="p1p0sccri"/><path class="jhi_o5ioo"/><path class="vn-0anjrs"/><path class="vfur5-j8t"/><path class="rmb97ckzl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slack-twotone"} {...others} />);
}

export default Component;
