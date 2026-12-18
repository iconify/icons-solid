import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/z/zviqeabxx.css';
import '../../css/c/cf32pvfhi.css';
import '../../css/r/r60-w0pvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGf2ZWHePN" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="zviqeabxx"/></mask></defs><g mask="url(#SVGf2ZWHePN)"><path class="cf32pvfhi"/></g><path class="r60-w0pvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:messages-square"} {...others} />);
}

export default Component;
