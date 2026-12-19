import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hyf70nbdk.css';
import '../../css/j/j4xod9b6y.css';
import '../../css/n/nowwtabic.css';
import '../../css/i/iyiyueukn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hyf70nbdk"/><path class="j4xod9b6y"/><path class="nowwtabic"/><path class="iyiyueukn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-add-broken"} {...others} />);
}

export default Component;
