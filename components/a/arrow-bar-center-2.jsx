import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ik94a8xnl.css';
import '../../css/y/ykty6xbbc.css';
import '../../css/e/e75imqblt.css';
import '../../css/v/vywfbob2r.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ik94a8xnl"/><path class="ykty6xbbc"/><path class="e75imqblt"/><path class="vywfbob2r"/><path class="lxqdbpbzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-center-2"} {...others} />);
}

export default Component;
