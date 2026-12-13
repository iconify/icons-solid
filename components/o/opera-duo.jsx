import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sg51kl-zz.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pzji0ibkx.css';
import '../../css/c/c3v2v8xks.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary sg51kl-zz"/><g class="dt0cm9dhy primary"><path class="pzji0ibkx"/><path class="c3v2v8xks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:opera-duo"} {...others} />);
}

export default Component;
