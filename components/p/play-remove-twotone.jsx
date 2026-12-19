import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/e/ee7k38byb.css';
import '../../css/u/uj--bbbgm.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/s/s-ggt_b2b.css';
import '../../css/v/vhzwt8l8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzssnlc-y"/><path class="ee7k38byb"/><path class="uj--bbbgm"/><g class="fj-6xh4wb"><path class="s-ggt_b2b"/><path class="vhzwt8l8e"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-remove-twotone"} {...others} />);
}

export default Component;
