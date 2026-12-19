import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/et2fniema.css';
import '../../css/h/hbbp9uqlz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="et2fniema"/><path class="hbbp9uqlz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lovely-twotone"} {...others} />);
}

export default Component;
