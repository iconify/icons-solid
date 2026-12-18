import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lbv-npdiw.css';
import '../../css/y/ymvcv4bsc.css';
import '../../css/k/kgdvowbus.css';
import '../../css/r/rhowa_xme.css';
import '../../css/v/vfj8q6b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lbv-npdiw"/><path class="ymvcv4bsc"/><path class="kgdvowbus"/><path class="rhowa_xme"/><path class="vfj8q6b6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wristwatch"} {...others} />);
}

export default Component;
