import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwke8wbln.css';
import '../../css/r/r_4-sbzdm.css';
import '../../css/z/zm9pbgbsy.css';
import '../../css/a/ar7ksobsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pwke8wbln"/><circle class="r_4-sbzdm"/><circle class="zm9pbgbsy"/><path class="ar7ksobsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:cart-x"} {...others} />);
}

export default Component;
