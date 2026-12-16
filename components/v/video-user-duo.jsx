import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zhnojdbpi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c6x0vbbwk.css';
import '../../css/x/xa53su97y.css';
import '../../css/j/j9ockibvs.css';
import '../../css/o/o41k_z7_s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary zhnojdbpi"/><g class="dt0cm9dhy primary"><path class="c6x0vbbwk"/><path class="xa53su97y"/><path class="j9ockibvs"/><path class="o41k_z7_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:video-user-duo"} {...others} />);
}

export default Component;
