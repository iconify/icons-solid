import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/akf-8bbra.css';
import '../../css/t/t_4y7fbue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="akf-8bbra"/><path class="t_4y7fbue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:transaction-minus-twotone"} {...others} />);
}

export default Component;
