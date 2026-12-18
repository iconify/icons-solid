import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijfke2bwc.css';
import '../../css/z/zgfe8yb_f.css';
import '../../css/u/u24w329eu.css';
import '../../css/r/rqhhvkj5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ijfke2bwc"/><path class="zgfe8yb_f"/><path class="u24w329eu"/><path class="rqhhvkj5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:quote"} {...others} />);
}

export default Component;
