import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tzzbu-bhf.css';
import '../../css/z/z5kbfsbsk.css';
import '../../css/g/gljj6gbpf.css';
import '../../css/x/x1jfh9bgw.css';
import '../../css/n/nrw_fwbpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tzzbu-bhf"/><path class="z5kbfsbsk"/><path class="gljj6gbpf"/><path class="x1jfh9bgw"/><path class="nrw_fwbpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-broken"} {...others} />);
}

export default Component;
