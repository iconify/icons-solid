import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b_6yf9bke.css';
import '../../css/y/ypqotqfuz.css';
import '../../css/h/h5gz6jbcm.css';
import '../../css/v/v3ocqybxk.css';
import '../../css/z/zrlh-6b7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b_6yf9bke"/><path class="ypqotqfuz"/><path class="h5gz6jbcm"/><path class="v3ocqybxk"/><path class="zrlh-6b7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:react"} {...others} />);
}

export default Component;
