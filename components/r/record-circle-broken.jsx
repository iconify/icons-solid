import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9s_v4bjk.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z9s_v4bjk"/><path class="npexi2b6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:record-circle-broken"} {...others} />);
}

export default Component;
