import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/u/unf4wtu2b.css';
import '../../css/x/xuzv_kbdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="unf4wtu2b"/><path class="xuzv_kbdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2"} {...others} />);
}

export default Component;
