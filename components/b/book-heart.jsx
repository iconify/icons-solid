import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e2chsmeei.css';
import '../../css/m/m23z41wgk.css';
import '../../css/d/drep_nb0g.css';
import '../../css/j/j-9wjbc3x.css';
import '../../css/c/cqp11e53i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e2chsmeei"/><path class="m23z41wgk"/><path class="drep_nb0g wm-shine"/><path class="j-9wjbc3x wm-k"/><path class="cqp11e53i wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:book-heart"} {...others} />);
}

export default Component;
