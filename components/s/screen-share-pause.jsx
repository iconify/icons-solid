import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bnurv_b2n.css';
import '../../css/q/qmb3s7jkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bnurv_b2n"/><line x1="12" x2="12" y1="13" y2="7"/><path class="qmb3s7jkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screen-share-pause"} {...others} />);
}

export default Component;
