import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-ppm8buf.css';
import '../../css/p/pcyqgwbzx.css';
import '../../css/y/ymvh88b-n.css';
import '../../css/f/f1i3o2bfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t-ppm8buf"/><path class="pcyqgwbzx"/><path class="ymvh88b-n"/><path class="f1i3o2bfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:repeat"} {...others} />);
}

export default Component;
