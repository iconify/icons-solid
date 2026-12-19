import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tens5kz8t.css';
import '../../css/q/qu1cp-bcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tens5kz8t"/><path class="qu1cp-bcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magic-star-twotone"} {...others} />);
}

export default Component;
