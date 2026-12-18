import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhleo5b6p.css';
import '../../css/y/yqmfts9fc.css';
import '../../css/b/bnotl1bth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uhleo5b6p"/><path class="yqmfts9fc"/><line x1="12" x2="12" y1="10" y2="7"/><path class="bnotl1bth"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seed"} {...others} />);
}

export default Component;
