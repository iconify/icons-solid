import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zgznnvbya.css';
import '../../css/o/o_wjx4k8s.css';
import '../../css/f/f39zf45re.css';
import '../../css/s/sgovrqx4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zgznnvbya"/><path class="o_wjx4k8s"/><path class="f39zf45re"/><path class="sgovrqx4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-rain-wind"} {...others} />);
}

export default Component;
