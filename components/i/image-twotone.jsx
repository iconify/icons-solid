import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jyiuftavb.css';
import '../../css/s/s25bqebia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jyiuftavb"/><path class="s25bqebia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:image-twotone"} {...others} />);
}

export default Component;
