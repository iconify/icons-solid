import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eq-6wqblo.css';
import '../../css/f/fl1yfk4dq.css';
import '../../css/r/rfmxj39im.css';
import '../../css/x/xv5ne4b_y.css';
import '../../css/a/ah1fwe_jm.css';
import '../../css/r/rv542wbsv.css';
import '../../css/g/gcdhlwbse.css';
import '../../css/d/d773gdctl.css';
import '../../css/g/gmgk_fbwx.css';
import '../../css/v/vc6-57bqi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eq-6wqblo wm-shadow"/><path class="fl1yfk4dq wm-k"/><path class="rfmxj39im wm-k"/><path class="wm-k xv5ne4b_y"/><path class="ah1fwe_jm wm-k"/><path class="rv542wbsv wm-k"/><path class="gcdhlwbse wm-shine"/><path class="d773gdctl wm-a"/><path class="gmgk_fbwx wm-a"/><path class="vc6-57bqi wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:mic-2"} {...others} />);
}

export default Component;
