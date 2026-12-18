import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr5tnrb-a.css';
import '../../css/z/zls1_oujj.css';
import '../../css/p/pqf_ktbjb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wr5tnrb-a"/><circle class="zls1_oujj"/><line x1="12" x2="12" y1="15.5" y2="21"/><path class="pqf_ktbjb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sunflower"} {...others} />);
}

export default Component;
