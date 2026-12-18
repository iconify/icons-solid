import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vzj65qxjg.css';
import '../../css/y/yx-m5ccfb.css';
import '../../css/z/zmz0yw5aw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vzj65qxjg"/><path class="yx-m5ccfb"/><path class="zmz0yw5aw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cards-text"} {...others} />);
}

export default Component;
