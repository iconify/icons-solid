import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/w/w-rkbq44h.css';
import '../../css/j/jy12r4bvr.css';
import '../../css/c/cmpvplz2t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="w-rkbq44h"/><circle class="jy12r4bvr"/><circle class="cmpvplz2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:curves"} {...others} />);
}

export default Component;
