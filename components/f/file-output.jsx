import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/rieisbc9a.css';
import '../../css/e/er8g2sx5g.css';
import '../../css/v/vlz--rcef.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGfvq9zeob" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="rieisbc9a"/></mask></defs><g mask="url(#SVGfvq9zeob)"><path class="er8g2sx5g"/></g><path class="vlz--rcef"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-output"} {...others} />);
}

export default Component;
