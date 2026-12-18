import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrf9-14do.css';
import '../../css/f/fpl-6y6ad.css';
import '../../css/a/a3wqs5bwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lrf9-14do"/><circle class="fpl-6y6ad"/><rect class="a3wqs5bwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shapes"} {...others} />);
}

export default Component;
