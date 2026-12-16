import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/w/wz6wyd0qz.css';
import '../../css/c/cpdtxybbf.css';
import '../../css/e/e9cn9tbyo.css';
import '../../css/u/uragqyb9t.css';
import '../../css/s/s-kg967lo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="wz6wyd0qz"/><path class="cpdtxybbf"/><path class="e9cn9tbyo"/><path class="uragqyb9t"/><path class="s-kg967lo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-closed"} {...others} />);
}

export default Component;
