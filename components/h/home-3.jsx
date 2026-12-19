import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbmekgakb.css';
import '../../css/x/x968vpb-v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hbmekgakb"/><path class="x968vpb-v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-3"} {...others} />);
}

export default Component;
