import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r-c0-cc6b.css';
import '../../css/m/m9nee9utt.css';
import '../../css/s/soxopmr_y.css';
import '../../css/r/r044l_b_x.css';
import '../../css/d/dnvekjbcf.css';
import '../../css/c/c4jkoybzh.css';
import '../../css/c/covoqzbev.css';
import '../../css/y/y372pxjnd.css';
import '../../css/e/ec_f8ybsf.css';
import '../../css/s/s35yodanj.css';
import '../../css/e/er1yoeb2r.css';
import '../../css/z/z475fobui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r-c0-cc6b"/><path class="m9nee9utt"/><path class="soxopmr_y"/><path class="r044l_b_x"/><path class="dnvekjbcf"/><path class="c4jkoybzh"/><path class="covoqzbev"/><path class="y372pxjnd"/><path class="ec_f8ybsf"/><path class="s35yodanj"/><path class="er1yoeb2r"/><path class="z475fobui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:antenna-duotone"} {...others} />);
}

export default Component;
