import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jhqyie5wu.css';
import '../../css/d/dce5c6b-d.css';
import '../../css/v/v-vwcqbtl.css';
import '../../css/z/zvk_tbczu.css';
import '../../css/r/rqmwbt5cq.css';
import '../../css/z/z66vrx45a.css';
import '../../css/q/q9ms22bsi.css';
import '../../css/e/elx4_acxt.css';
import '../../css/s/sg5270btb.css';
import '../../css/a/a196p-bcn.css';
import '../../css/i/ip5fx2b7a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jhqyie5wu wm-shadow"/><path class="dce5c6b-d wm-k"/><path class="v-vwcqbtl wm-k"/><path class="wm-k zvk_tbczu"/><path class="rqmwbt5cq wm-k"/><path class="wm-shine z66vrx45a"/><path class="q9ms22bsi wm-a"/><path class="elx4_acxt wm-a"/><path class="sg5270btb wm-a"/><path class="a196p-bcn wm-a"/><path class="ip5fx2b7a wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:a-arrow-up"} {...others} />);
}

export default Component;
