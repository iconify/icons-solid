import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wj6e-unvw.css';
import '../../css/c/c_npl4bno.css';
import '../../css/g/gx584wx1g.css';
import '../../css/b/bud_9_bew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wj6e-unvw"/><line x1="6" x2="18" y1="12" y2="12"/><circle class="c_npl4bno"/><circle class="gx584wx1g"/><circle class="bud_9_bew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:domino"} {...others} />);
}

export default Component;
