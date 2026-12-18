import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eaa22g_uu.css';
import '../../css/s/s29q_5bdg.css';
import '../../css/b/bpnc_ebor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eaa22g_uu"/><path class="s29q_5bdg"/><path class="bpnc_ebor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:asterisk"} {...others} />);
}

export default Component;
