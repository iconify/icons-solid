import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ekis3tbxk.css';
import '../../css/l/lwi5nqb5n.css';
import '../../css/j/jfoy63bxk.css';
import '../../css/v/vuljru-ii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ekis3tbxk"/><path class="lwi5nqb5n"/></g><path class="jfoy63bxk"/><path class="vuljru-ii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-circle-duotone"} {...others} />);
}

export default Component;
