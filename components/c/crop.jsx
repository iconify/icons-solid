import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1bngjm4k.css';
import '../../css/k/k-iiz1xpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s1bngjm4k"/><path class="k-iiz1xpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:crop"} {...others} />);
}

export default Component;
