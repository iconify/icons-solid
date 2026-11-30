import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vcc7yrgyx.css';
import '../../css/s/sm-3l3bqg.css';
import '../../css/h/heyksv45q.css';
import '../../css/f/fpdeugbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vcc7yrgyx"/><path class="sm-3l3bqg"/><path class="heyksv45q"/><path class="fpdeugbvx"/><path class="sm-3l3bqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouse-right-duotone"} {...others} />);
}

export default Component;
