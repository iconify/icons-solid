import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i20ugzycv.css';
import '../../css/t/tnxh-mbkm.css';
import '../../css/m/mve1njbyp.css';
import '../../css/r/rdijxyssl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="i20ugzycv"/><path class="tnxh-mbkm"/><path class="mve1njbyp"/><path class="rdijxyssl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:list-minus"} {...others} />);
}

export default Component;
