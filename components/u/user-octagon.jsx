import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/f/fm9ptbbxi.css';
import '../../css/x/xyxwm6bdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sf4t1nbks"/><path class="fm9ptbbxi"/><path class="xyxwm6bdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon"} {...others} />);
}

export default Component;
