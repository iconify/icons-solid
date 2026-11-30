import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nqky8_bxq.css';
import '../../css/y/y_jndp5nn.css';
import '../../css/x/x92wqcsqd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="nqky8_bxq"/><path class="y_jndp5nn"/><path class="x92wqcsqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hard-hat"} {...others} />);
}

export default Component;
