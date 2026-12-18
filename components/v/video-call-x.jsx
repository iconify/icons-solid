import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gor_t79jn.css';
import '../../css/p/pxjisubfp.css';
import '../../css/l/lw8zu6bsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gor_t79jn"/><circle class="pxjisubfp"/><path class="lw8zu6bsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video-call-x"} {...others} />);
}

export default Component;
