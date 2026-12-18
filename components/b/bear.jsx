import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dw7_y9yvk.css';
import '../../css/g/gi-rp4b4k.css';
import '../../css/l/l58sfsrmu.css';
import '../../css/l/lyh933b5e.css';
import '../../css/q/qe35tgbym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dw7_y9yvk"/><path class="gi-rp4b4k"/><circle class="l58sfsrmu"/><circle class="lyh933b5e"/><path class="qe35tgbym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bear"} {...others} />);
}

export default Component;
