import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/g/gj4xr2vpi.css';
import '../../css/b/b8jmti17m.css';
import '../../css/s/s_sf7wggx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="gj4xr2vpi"/><path class="b8jmti17m"/><path class="s_sf7wggx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-wink"} {...others} />);
}

export default Component;
