import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w4u9oyjyn.css';
import '../../css/c/cvle9jjke.css';
import '../../css/k/kvgsdubam.css';
import '../../css/n/nzdk-8bxr.css';
import '../../css/v/vvu4z4b5h.css';
import '../../css/y/y_zjmy9bj.css';
import '../../css/b/b-mu1dbaj.css';
import '../../css/p/pk74jifjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w4u9oyjyn wm-k"/><path class="cvle9jjke wm-k"/><path class="kvgsdubam wm-k"/><path class="nzdk-8bxr wm-k"/><path class="vvu4z4b5h wm-shine"/><path class="wm-s y_zjmy9bj"/><path class="b-mu1dbaj wm-s"/><path class="pk74jifjs wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:tickets-plane"} {...others} />);
}

export default Component;
