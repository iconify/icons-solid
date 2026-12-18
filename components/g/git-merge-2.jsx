import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hoa5qk37k.css';
import '../../css/s/s0u7psldc.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/a/aj5ossb-i.css';
import '../../css/v/vi2qjpb_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hoa5qk37k"/><path class="s0u7psldc"/><path class="e5v3e4b4n"/><path class="aj5ossb-i"/><path class="vi2qjpb_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-merge-2"} {...others} />);
}

export default Component;
