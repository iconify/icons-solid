import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e0hog7bfs.css';
import '../../css/v/vz38o8bkz.css';
import '../../css/i/ilk7r664z.css';
import '../../css/f/f45a2ep1n.css';
import '../../css/n/ng6ewzbht.css';
import '../../css/k/kzu0ldehe.css';
import '../../css/y/yxdh5obsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e0hog7bfs"/><path class="vz38o8bkz"/><path class="ilk7r664z wm-shine"/><path class="f45a2ep1n wm-k"/><path class="ng6ewzbht wm-a"/><path class="kzu0ldehe"/><path class="yxdh5obsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:calendar-fold"} {...others} />);
}

export default Component;
