import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/y/ywtnn6j6v.css';
import '../../css/u/ugscf0-5j.css';
import '../../css/r/r2w8wvbcv.css';
import '../../css/s/s_ahojwqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m5izxujgs"/><path class="ywtnn6j6v"/><path class="ugscf0-5j"/><path class="r2w8wvbcv"/><path class="s_ahojwqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-square-broken"} {...others} />);
}

export default Component;
