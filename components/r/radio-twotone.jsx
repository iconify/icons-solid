import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv6pamd2e.css';
import '../../css/p/pkg1cwb8e.css';
import '../../css/d/d83un4k1b.css';
import '../../css/u/uekdvv3cm.css';
import '../../css/z/zlo_7qb-n.css';
import '../../css/i/iexky0uqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zv6pamd2e"/><path class="pkg1cwb8e"/><path class="d83un4k1b"/><path class="uekdvv3cm"/><path class="zlo_7qb-n"/><path class="iexky0uqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radio-twotone"} {...others} />);
}

export default Component;
