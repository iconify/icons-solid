import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qo7oyccei.css';
import '../../css/n/ngdzi-z-s.css';
import '../../css/q/qp04yw7ln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qo7oyccei"/><path class="ngdzi-z-s"/><path class="qp04yw7ln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:audio-to-image"} {...others} />);
}

export default Component;
