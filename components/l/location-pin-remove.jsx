import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q0nr0abiu.css';
import '../../css/k/ktp0lz51w.css';
import '../../css/y/yxeivzb0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="q0nr0abiu"/><path class="ktp0lz51w"/><path class="yxeivzb0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin-remove"} {...others} />);
}

export default Component;
