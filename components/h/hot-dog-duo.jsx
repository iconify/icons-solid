import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iat3z0izw.css';
import '../../css/j/j4n3mq5sd.css';
import '../../css/n/n_dirfihj.css';
import '../../css/i/im_nw39lp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iat3z0izw"/><path class="j4n3mq5sd wm-a"/><path class="n_dirfihj"/><path class="im_nw39lp wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hot-dog-duo"} {...others} />);
}

export default Component;
