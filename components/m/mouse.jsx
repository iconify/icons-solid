import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/woyu1vbgx.css';
import '../../css/v/v4ipj5bxi.css';
import '../../css/k/kslc2ub3l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="woyu1vbgx"/><path class="v4ipj5bxi"/><path class="kslc2ub3l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mouse"} {...others} />);
}

export default Component;
