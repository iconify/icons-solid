import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j8wi1ivqh.css';
import '../../css/d/dud9cob-h.css';
import '../../css/t/t5azxzb5q.css';
import '../../css/x/x7d9ulbec.css';
import '../../css/l/lddkoqbmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="j8wi1ivqh"/><circle class="dud9cob-h"/><circle class="t5azxzb5q"/><circle class="x7d9ulbec"/><path class="lddkoqbmo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lottery"} {...others} />);
}

export default Component;
