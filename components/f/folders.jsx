import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/r1_deac5a.css';
import '../../css/w/wa2haxp5t.css';
import '../../css/e/et9bmdrld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG16m1tduB" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="r1_deac5a"/></mask></defs><g mask="url(#SVG16m1tduB)"><path class="wa2haxp5t"/></g><path class="et9bmdrld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folders"} {...others} />);
}

export default Component;
