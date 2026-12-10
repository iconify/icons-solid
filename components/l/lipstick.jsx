import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/d/dz1qxlsnp.css';
import '../../css/j/jof01kbue.css';
import '../../css/v/vshcd6beq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGgEvzbd3d" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="dz1qxlsnp"/></mask></defs><g mask="url(#SVGgEvzbd3d)"><path class="jof01kbue"/></g><path class="vshcd6beq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lipstick"} {...others} />);
}

export default Component;
