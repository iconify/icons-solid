import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o86n0_rfj.css';
import '../../css/l/lfiuj7b9t.css';
import '../../css/h/hu263obsw.css';
import '../../css/i/ifxgvbizo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o86n0_rfj"/><rect class="lfiuj7b9t"/><rect class="hu263obsw"/><line x1="9" x2="15" y1="6" y2="6"/><path class="ifxgvbizo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pipeline-check"} {...others} />);
}

export default Component;
