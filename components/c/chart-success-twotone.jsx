import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/f/fqbkhkb1e.css';
import '../../css/h/hfrwwx6uc.css';
import '../../css/v/valv6157x.css';
import '../../css/h/hwdkthbvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="b-2g2_bvn"/><path class="fqbkhkb1e"/><path class="hfrwwx6uc"/><path class="valv6157x"/><path class="hwdkthbvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-success-twotone"} {...others} />);
}

export default Component;
