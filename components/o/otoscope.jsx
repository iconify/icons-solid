import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z__xrfqje.css';
import '../../css/p/pl_00gbkw.css';
import '../../css/j/j9gkwvc4m.css';
import '../../css/k/kzn--ub0n.css';
import '../../css/c/cdg_uf01v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z__xrfqje"/><path class="pl_00gbkw"/><rect class="j9gkwvc4m"/><path class="kzn--ub0n"/><rect class="cdg_uf01v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:otoscope"} {...others} />);
}

export default Component;
