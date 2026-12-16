import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr6xr698g.css';
import '../../css/j/jwnzolaoe.css';
import '../../css/x/xkvl5huhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lr6xr698g"/><path class="jwnzolaoe"/><path class="xkvl5huhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:terminal-record"} {...others} />);
}

export default Component;
