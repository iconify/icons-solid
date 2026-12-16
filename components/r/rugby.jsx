import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mwcxu-bvd.css';
import '../../css/b/bst0v1l5x.css';
import '../../css/e/edyq-jb6y.css';
import '../../css/w/wcp3jdpks.css';
import '../../css/q/q37xp3n4j.css';
import '../../css/q/qwtdcqb3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mwcxu-bvd wm-k"/><path class="bst0v1l5x wm-k"/><path class="edyq-jb6y wm-k"/><path class="wcp3jdpks wm-k"/><path class="q37xp3n4j wm-shine"/><path class="qwtdcqb3a wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:rugby"} {...others} />);
}

export default Component;
