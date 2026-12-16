import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jhqyie5wu.css';
import '../../css/d/dce5c6b-d.css';
import '../../css/v/v-vwcqbtl.css';
import '../../css/z/zvk_tbczu.css';
import '../../css/r/rqmwbt5cq.css';
import '../../css/z/z66vrx45a.css';
import '../../css/w/wvt2yfqvy.css';
import '../../css/c/ctuc37eqn.css';
import '../../css/o/oxucy5bqa.css';
import '../../css/d/dxjgb42oa.css';
import '../../css/r/r3j5ncbpk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jhqyie5wu wm-shadow"/><path class="dce5c6b-d wm-k"/><path class="v-vwcqbtl wm-k"/><path class="wm-k zvk_tbczu"/><path class="rqmwbt5cq wm-k"/><path class="wm-shine z66vrx45a"/><path class="wm-a wvt2yfqvy"/><path class="ctuc37eqn wm-a"/><path class="oxucy5bqa wm-a"/><path class="dxjgb42oa wm-a"/><path class="r3j5ncbpk wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:a-arrow-down"} {...others} />);
}

export default Component;
