import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t7ivywbam.css';
import '../../css/d/dl-zyac5y.css';
import '../../css/i/iqcs566es.css';
import '../../css/i/ibnhf-uns.css';
import '../../css/c/c-i2kcbzu.css';
import '../../css/t/t5weo_fjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t7ivywbam"/><rect class="dl-zyac5y"/><line x1="10.5" x2="13.5" y1="9" y2="9"/><line x1="10.5" x2="13.5" y1="15" y2="15"/><circle class="iqcs566es"/><circle class="ibnhf-uns"/><circle class="c-i2kcbzu"/><circle class="t5weo_fjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hinge"} {...others} />);
}

export default Component;
