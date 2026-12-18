import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gv9bzpn1y.css';
import '../../css/q/qeagblzyp.css';
import '../../css/a/arxkfd95z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gv9bzpn1y"/><circle class="qeagblzyp"/><path class="arxkfd95z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wrestling"} {...others} />);
}

export default Component;
