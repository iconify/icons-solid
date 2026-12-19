import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ak2f73bzt.css';
import '../../css/y/y9_s2qp0x.css';
import '../../css/d/doth_lbmi.css';
import '../../css/n/nju_pcbnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ak2f73bzt"/><path class="y9_s2qp0x"/><path class="doth_lbmi"/><path class="nju_pcbnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-slash-bold"} {...others} />);
}

export default Component;
