import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlbg2zbje.css';
import '../../css/v/vu_1a4bdy.css';
import '../../css/o/opumabb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dlbg2zbje"/><path class="vu_1a4bdy"/><path class="opumabb1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ghost-broken"} {...others} />);
}

export default Component;
