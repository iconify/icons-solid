import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kswn6t37c.css';
import '../../css/w/wgxoqac6h.css';
import '../../css/c/cmy-ggb5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kswn6t37c"/><path class="wgxoqac6h"/><path class="cmy-ggb5k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon-broken"} {...others} />);
}

export default Component;
