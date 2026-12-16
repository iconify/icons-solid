import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kvt73ntup.css';
import '../../css/h/hruivkbqc.css';
import '../../css/n/nrt9x4d-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="kvt73ntup wm-shadow"/><path class="hruivkbqc wm-shadow"/><path class="nrt9x4d-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cupid-bow"} {...others} />);
}

export default Component;
