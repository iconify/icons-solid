import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/c/cckgtvz9u.css';
import '../../css/z/ziadw2b_o.css';
import '../../css/d/dfcozrntn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="klpatrehb"/><path class="cckgtvz9u"/><path class="ziadw2b_o"/><path class="dfcozrntn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-disscount-twotone"} {...others} />);
}

export default Component;
