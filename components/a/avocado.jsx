import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ew_37kzck.css';
import '../../css/v/vn3l_pb9b.css';
import '../../css/t/tjjqbvoem.css';
import '../../css/k/kdu3enjdu.css';
import '../../css/e/e9ghxvw0b.css';
import '../../css/w/w2fztoooz.css';
import '../../css/f/fhv9pibbw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ew_37kzck wm-k"/><path class="vn3l_pb9b wm-k"/><path class="tjjqbvoem wm-k"/><path class="kdu3enjdu wm-shine"/><path class="e9ghxvw0b wm-a"/><path class="w2fztoooz wm-a"/><path class="fhv9pibbw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:avocado"} {...others} />);
}

export default Component;
