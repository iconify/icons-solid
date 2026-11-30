import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/a/afg00tbbx.css';
import '../../css/s/sqzlnnbxs.css';
import '../../css/n/n_j_w24ij.css';
import '../../css/k/krz2xczau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4FznPb0F" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="afg00tbbx"/></mask></defs><g mask="url(#SVG4FznPb0F)"><path class="sqzlnnbxs"/></g><path class="n_j_w24ij"/><path class="krz2xczau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:app-windows"} {...others} />);
}

export default Component;
