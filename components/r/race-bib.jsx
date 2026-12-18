import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jh46kbbib.css';
import '../../css/k/k8cyd5lgb.css';
import '../../css/y/yvgqmnmiy.css';
import '../../css/n/n5te0qgpr.css';
import '../../css/v/v1tlkqdjh.css';
import '../../css/b/b7a7bu_nd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jh46kbbib"/><path class="k8cyd5lgb"/><circle class="yvgqmnmiy"/><circle class="n5te0qgpr"/><circle class="v1tlkqdjh"/><circle class="b7a7bu_nd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:race-bib"} {...others} />);
}

export default Component;
