import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/sz14lub0c.css';
import '../../css/r/rp38qmxjf.css';
import '../../css/h/hfrwwx6uc.css';
import '../../css/v/valv6157x.css';
import '../../css/h/hwdkthbvd.css';
import '../../css/b/b-2g2_bvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="sz14lub0c"/><path class="rp38qmxjf"/></g><path class="hfrwwx6uc"/><path class="valv6157x"/><path class="hwdkthbvd"/><path class="b-2g2_bvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-fail-twotone"} {...others} />);
}

export default Component;
