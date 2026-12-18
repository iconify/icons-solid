import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/k/k0sv67bqm.css';
import '../../css/c/ctc0rleiz.css';
import '../../css/k/k95eui51o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="k0sv67bqm"/><path class="ctc0rleiz"/><path class="k95eui51o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:microwave"} {...others} />);
}

export default Component;
