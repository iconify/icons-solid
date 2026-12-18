import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/txyaxgkpf.css';
import '../../css/x/xz64_fq4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="txyaxgkpf"/><path class="xz64_fq4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:high-voltage"} {...others} />);
}

export default Component;
