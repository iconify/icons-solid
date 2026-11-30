import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/u6wmx_iun.css';
import '../../css/f/fv7b4efob.css';
import '../../css/g/gz0f1obyh.css';
import '../../css/v/v0b_6ua5e.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGVUwcRdcW" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u6wmx_iun"/></mask></defs><g mask="url(#SVGVUwcRdcW)" transform="translate(-.664 -.664)scale(1.083)"><path class="fv7b4efob"/></g><g mask="url(#SVGVUwcRdcW)" transform="translate(-.664 -.664)scale(1.083)"><path class="gz0f1obyh"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="v0b_6ua5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:chart-bar"} {...others} />);
}

export default Component;
