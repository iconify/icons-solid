import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/hh-lu8f9q.css';
import '../../css/z/zl4a3y5ka.css';
import '../../css/r/r2aptlhlv.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGlkNLIcXF" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="hh-lu8f9q"/></mask></defs><g mask="url(#SVGlkNLIcXF)"><path class="zl4a3y5ka"/></g><path class="r2aptlhlv"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-cursor-input-ai"} {...others} />);
}

export default Component;
