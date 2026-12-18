import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/ryxr7kb9f.css';
import '../../css/z/zv4q26cxx.css';
import '../../css/g/gp451nfnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGf6XAAaqh" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ryxr7kb9f"/></mask></defs><g mask="url(#SVGf6XAAaqh)"><path class="zv4q26cxx"/></g><path class="gp451nfnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shuffle"} {...others} />);
}

export default Component;
