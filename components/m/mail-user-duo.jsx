import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qevk76khl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vsxcqxblr.css';
import '../../css/a/ae_rx-a4y.css';
import '../../css/n/nqo0csbfb.css';
import '../../css/j/j0b86emnt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qevk76khl secondary"/><g class="dt0cm9dhy primary"><path class="vsxcqxblr"/><path class="ae_rx-a4y"/><path class="nqo0csbfb"/><path class="j0b86emnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mail-user-duo"} {...others} />);
}

export default Component;
