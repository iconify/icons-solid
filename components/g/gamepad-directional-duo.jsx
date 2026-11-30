import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hvg4zpckf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k919_h8-x.css';
import '../../css/b/bqy2wmbhk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hvg4zpckf secondary"/><g class="dt0cm9dhy primary"><path class="k919_h8-x"/><path class="bqy2wmbhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:gamepad-directional-duo"} {...others} />);
}

export default Component;
