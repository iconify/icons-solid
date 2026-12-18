import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/b/b8jmti17m.css';
import '../../css/s/s_sf7wggx.css';
import '../../css/k/k0qa2ubuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="b8jmti17m"/><path class="s_sf7wggx"/><path class="k0qa2ubuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-satisfied"} {...others} />);
}

export default Component;
