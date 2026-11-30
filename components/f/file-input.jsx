import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/m/myjlrbcvc.css';
import '../../css/q/q19v48bzs.css';
import '../../css/g/gdnq5vbtf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGtzwIacwI" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="myjlrbcvc"/></mask></defs><g mask="url(#SVGtzwIacwI)"><path class="q19v48bzs"/></g><path class="gdnq5vbtf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-input"} {...others} />);
}

export default Component;
