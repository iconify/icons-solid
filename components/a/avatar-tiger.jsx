import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qljrflgbc.css';
import '../../css/s/s8msu2bao.css';
import '../../css/q/qo07h4b6a.css';
import '../../css/e/e8kgytdlg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qljrflgbc wm-shadow"/><path class="s8msu2bao wm-shadow"/><path class="qo07h4b6a"/><path class="e8kgytdlg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-tiger"} {...others} />);
}

export default Component;
