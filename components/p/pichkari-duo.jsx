import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g476-sbyw.css';
import '../../css/v/v4vo99bux.css';
import '../../css/i/im4ornbqh.css';
import '../../css/y/y3hz9zb3g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g476-sbyw"/><path class="v4vo99bux wm-a"/><path class="im4ornbqh"/><path class="wm-s y3hz9zb3g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pichkari-duo"} {...others} />);
}

export default Component;
