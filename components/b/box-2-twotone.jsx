import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/u/unf4wtu2b.css';
import '../../css/x/xuzv_kbdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="unf4wtu2b"/></g><path class="xuzv_kbdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-twotone"} {...others} />);
}

export default Component;
