import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/kpy2l27rj.css';
import '../../css/y/yb4u0ackf.css';
import '../../css/e/eecuher1n.css';
import '../../css/p/ppmbk1b_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGN0pabdvX" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="kpy2l27rj"/></mask></defs><g mask="url(#SVGN0pabdvX)"><path class="yb4u0ackf"/></g><g mask="url(#SVGN0pabdvX)"><path class="eecuher1n"/></g><path class="ppmbk1b_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-sun"} {...others} />);
}

export default Component;
