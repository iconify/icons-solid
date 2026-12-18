import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4qnnrb5s.css';
import '../../css/b/byajpt_sl.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/k/k7o93czvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4qnnrb5s"/><path class="byajpt_sl"/><path class="rsrhfac5n"/><path class="k7o93czvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:camera-off-2"} {...others} />);
}

export default Component;
