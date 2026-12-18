import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yq30cdbdz.css';
import '../../css/n/nrzdpybei.css';
import '../../css/v/vp7qfcbub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yq30cdbdz"/><circle class="nrzdpybei"/><path class="vp7qfcbub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:conference-call"} {...others} />);
}

export default Component;
