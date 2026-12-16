import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/csxpz2ako.css';
import '../../css/j/jjbgo0q1s.css';
import '../../css/w/wa3frmb5w.css';
import '../../css/s/sa-qvebsq.css';
import '../../css/r/rt9v9sb0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="csxpz2ako wm-k"/><path class="jjbgo0q1s wm-shine"/><path class="wa3frmb5w wm-shine"/><path class="sa-qvebsq wm-shine"/><path class="rt9v9sb0t wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:folder-git"} {...others} />);
}

export default Component;
