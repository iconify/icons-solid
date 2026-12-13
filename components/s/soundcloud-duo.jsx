import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dq93b1key.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xpphy__4v.css';
import '../../css/c/cmdsudahr.css';
import '../../css/l/lac79jbbn.css';
import '../../css/e/eozi-ih-e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dq93b1key secondary"/><g class="dt0cm9dhy primary"><path class="xpphy__4v"/><path class="cmdsudahr"/><path class="lac79jbbn"/><path class="eozi-ih-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:soundcloud-duo"} {...others} />);
}

export default Component;
