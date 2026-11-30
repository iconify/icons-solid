import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tqi_kabmz.css';
import '../../css/r/r-her30kp.css';
import '../../css/i/iw0wvnbvc.css';
import '../../css/s/sqfdws_dg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tqi_kabmz"/><path class="r-her30kp"/><path class="iw0wvnbvc"/><path class="sqfdws_dg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:image-up"} {...others} />);
}

export default Component;
