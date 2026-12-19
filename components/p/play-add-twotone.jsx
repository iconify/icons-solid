import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/e/ee7k38byb.css';
import '../../css/g/gjytu_k-s.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/g/g7ln7zbsf.css';
import '../../css/t/tz7ehm0-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzssnlc-y"/><path class="ee7k38byb"/><path class="gjytu_k-s"/><g class="fj-6xh4wb"><path class="g7ln7zbsf"/><path class="tz7ehm0-s"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-add-twotone"} {...others} />);
}

export default Component;
