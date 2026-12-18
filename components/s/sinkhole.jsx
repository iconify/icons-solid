import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aomjp3boc.css';
import '../../css/z/zjwfu0cth.css';
import '../../css/o/o9g0t8b_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aomjp3boc"/><path class="zjwfu0cth"/><path class="o9g0t8b_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sinkhole"} {...others} />);
}

export default Component;
