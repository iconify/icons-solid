import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xr8j3bbdj.css';
import '../../css/v/vcha1xu_d.css';
import '../../css/v/vshw7tabq.css';
import '../../css/v/vmfg2vuuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xr8j3bbdj"/><path class="vcha1xu_d"/><path class="vshw7tabq"/><path class="vmfg2vuuz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-drive"} {...others} />);
}

export default Component;
