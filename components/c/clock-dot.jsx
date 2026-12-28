import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/y/yakie71jp.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/w/w4x1kx0fp.css';
import '../../css/h/hm_aco3bf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9a0NGeDh" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="yakie71jp"/></mask></defs><g mask="url(#SVG9a0NGeDh)"><path class="fxyn1lntg"/></g><g mask="url(#SVG9a0NGeDh)"><path class="w4x1kx0fp"/></g><path class="hm_aco3bf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-dot"} {...others} />);
}

export default Component;
