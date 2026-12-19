import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwsr4uyex.css';
import '../../css/v/v3qvk87wt.css';
import '../../css/t/tfyx9czhm.css';
import '../../css/j/j5m7gooyq.css';
import '../../css/i/igjlmtbae.css';
import '../../css/a/a3rf_zesr.css';
import '../../css/m/mmb6hfb2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dwsr4uyex"/><path class="v3qvk87wt"/><path class="tfyx9czhm"/><path class="j5m7gooyq"/><path class="igjlmtbae"/><path class="a3rf_zesr"/><path class="mmb6hfb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eye-slash-broken"} {...others} />);
}

export default Component;
