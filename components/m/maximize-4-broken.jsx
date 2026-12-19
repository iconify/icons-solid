import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vgr2zeb6e.css';
import '../../css/b/b7v2d8v3h.css';
import '../../css/s/s37y-5qao.css';
import '../../css/m/md5dwfmax.css';
import '../../css/s/shus5ubbj.css';
import '../../css/x/xop619bww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vgr2zeb6e"/><path class="b7v2d8v3h"/><path class="s37y-5qao"/><path class="md5dwfmax"/><path class="shus5ubbj"/><path class="xop619bww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4-broken"} {...others} />);
}

export default Component;
