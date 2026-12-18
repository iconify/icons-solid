import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/knwwn98ve.css';
import '../../css/v/vzv7t9npv.css';
import '../../css/x/xeu1mhbzu.css';
import '../../css/l/l58sfsrmu.css';
import '../../css/l/lyh933b5e.css';
import '../../css/x/xs613eb7m.css';
import '../../css/h/habun6bti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="knwwn98ve"/><line x1="8.01" x2="15.99" y1="15.5" y2="15.5"/><path class="vzv7t9npv"/><circle class="xeu1mhbzu"/><circle class="l58sfsrmu"/><circle class="lyh933b5e"/><circle class="xs613eb7m"/><circle class="habun6bti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gumball-machine"} {...others} />);
}

export default Component;
