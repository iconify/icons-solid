import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/p/p6sp6pbia.css';
import '../../css/p/pz7lnjc0a.css';
import '../../css/d/dea_cpblh.css';
import '../../css/q/qeaqf7bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGkdvDadNC" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="p6sp6pbia"/></mask></defs><g mask="url(#SVGkdvDadNC)"><path class="pz7lnjc0a"/></g><path class="dea_cpblh"/><path class="qeaqf7bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-notes"} {...others} />);
}

export default Component;
