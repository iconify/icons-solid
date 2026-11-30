import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/covoqzbev.css';
import '../../css/y/y372pxjnd.css';
import '../../css/e/ec_f8ybsf.css';
import '../../css/s/s35yodanj.css';
import '../../css/e/er1yoeb2r.css';
import '../../css/z/z475fobui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="covoqzbev"/><path class="y372pxjnd"/><path class="ec_f8ybsf"/><path class="s35yodanj"/><path class="er1yoeb2r"/><path class="z475fobui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:antenna"} {...others} />);
}

export default Component;
