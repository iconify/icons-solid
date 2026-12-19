import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/odzswyzql.css';
import '../../css/d/d31tajs6u.css';
import '../../css/f/fhdzjib-j.css';
import '../../css/g/ghdhc9bxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="odzswyzql"/><path class="d31tajs6u"/><path class="fhdzjib-j"/></g><path class="ghdhc9bxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-duotone"} {...others} />);
}

export default Component;
