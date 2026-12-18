import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/tsdrbykha.css';
import '../../css/m/mie-edcjr.css';
import '../../css/a/a6l3dmb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="tsdrbykha"/></g><g mask="url(#SVG4cLVzcXH)"><path class="mie-edcjr"/></g><g mask="url(#SVG4cLVzcXH)"><path class="a6l3dmb0l"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:school"} {...others} />);
}

export default Component;
