import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yj_mjubmk.css';
import '../../css/w/wr1ait34z.css';
import '../../css/p/p41g-mb0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yj_mjubmk"/><path class="wr1ait34z"/><line x1="12" x2="12" y1="8" y2="11"/><path class="p41g-mb0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cake"} {...others} />);
}

export default Component;
