import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p0annkkat.css';
import '../../css/d/dro7hobcw.css';
import '../../css/q/q76pkkbnp.css';
import '../../css/s/shi84j2lf.css';
import '../../css/o/omymfcb1t.css';
import '../../css/h/hvl31fv9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p0annkkat"/><path class="dro7hobcw"/><path class="q76pkkbnp"/><path class="shi84j2lf"/><path class="omymfcb1t"/><path class="hvl31fv9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-scatter"} {...others} />);
}

export default Component;
