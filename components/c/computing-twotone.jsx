import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/l/ljjmi8bvu.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/w/wcn347bcf.css';
import '../../css/i/iy9volb6b.css';
import '../../css/f/fq2_sabag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="ljjmi8bvu"/><g class="fj-6xh4wb"><path class="wcn347bcf"/><path class="iy9volb6b"/></g><path class="fq2_sabag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing-twotone"} {...others} />);
}

export default Component;
