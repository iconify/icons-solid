import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/rtuya_a0p.css';
import '../../css/p/ph7rg-4vi.css';
import '../../css/z/zz01frg9x.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="rtuya_a0p"/></g><g mask="url(#SVG4cLVzcXH)"><path class="ph7rg-4vi"/></g><g mask="url(#SVG4cLVzcXH)"><path class="zz01frg9x"/></g><path class="rv8l04xyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scan-face-ai"} {...others} />);
}

export default Component;
