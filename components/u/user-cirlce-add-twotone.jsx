import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzjz5acht.css';
import '../../css/b/b2_6u7qiw.css';
import '../../css/r/rz3qc1s7r.css';
import '../../css/o/o76dt8kkm.css';
import '../../css/t/tuxjg97hh.css';
import '../../css/x/xlt9yabid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mzjz5acht"/><path class="b2_6u7qiw"/><path class="rz3qc1s7r"/><path class="o76dt8kkm"/><path class="tuxjg97hh"/><path class="xlt9yabid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-cirlce-add-twotone"} {...others} />);
}

export default Component;
