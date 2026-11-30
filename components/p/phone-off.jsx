import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/d/d1bhxlbic.css';
import '../../css/a/azx-vbc8x.css';
import '../../css/h/h0llb3s0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzej0kc4S" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="d1bhxlbic"/></mask></defs><g mask="url(#SVGzej0kc4S)"><path class="azx-vbc8x"/></g><path class="h0llb3s0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:phone-off"} {...others} />);
}

export default Component;
