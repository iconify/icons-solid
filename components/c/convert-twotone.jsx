import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y--uqlblo.css';
import '../../css/k/k6xinjbft.css';
import '../../css/i/it71cacow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y--uqlblo"/><path class="k6xinjbft"/><path class="it71cacow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-twotone"} {...others} />);
}

export default Component;
