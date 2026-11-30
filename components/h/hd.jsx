import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/y/y5ccf_b1o.css';
import '../../css/w/wctkq8bue.css';
import '../../css/q/qjhu7eexv.css';
import '../../css/s/sysch4mtq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="y5ccf_b1o"/><path class="wctkq8bue"/><path class="qjhu7eexv"/><path class="sysch4mtq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hd"} {...others} />);
}

export default Component;
