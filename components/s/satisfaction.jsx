import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/etrb6ogfr.css';
import '../../css/e/ekpdw-ouy.css';
import '../../css/e/esl2_qylm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="etrb6ogfr"/><line x1="12" x2="16.21" y1="14.5" y2="10.96"/><circle class="ekpdw-ouy"/><path class="esl2_qylm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:satisfaction"} {...others} />);
}

export default Component;
