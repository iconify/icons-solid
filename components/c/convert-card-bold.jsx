import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';
import '../../css/t/tsfsa9tsm.css';
import '../../css/y/y4_i-5-ia.css';
import '../../css/b/bqd1r3ert.css';
import '../../css/h/h1ullhbni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oz5wy6bop"/><path class="l99r8bc-f"/><path class="tsfsa9tsm"/><path class="y4_i-5-ia"/><path class="bqd1r3ert"/><path class="h1ullhbni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-card-bold"} {...others} />);
}

export default Component;
