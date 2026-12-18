import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8vyzim1f.css';
import '../../css/k/kwvav1b0n.css';
import '../../css/g/gqi_96bmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k8vyzim1f"/><rect class="kwvav1b0n"/><circle class="gqi_96bmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chess-knight"} {...others} />);
}

export default Component;
