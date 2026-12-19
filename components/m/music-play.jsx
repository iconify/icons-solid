import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sykxx2b-m.css';
import '../../css/a/a32wy_vmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sykxx2b-m"/><path class="a32wy_vmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-play"} {...others} />);
}

export default Component;
