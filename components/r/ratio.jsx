import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fleci3bxi.css';
import '../../css/e/ehqtihhcn.css';
import '../../css/f/flqm6l8fy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG0Ve9DW5G" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fleci3bxi"/></mask></defs><g mask="url(#SVG0Ve9DW5G)"><path class="ehqtihhcn"/></g><path class="flqm6l8fy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ratio"} {...others} />);
}

export default Component;
