import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_akl_bco.css';
import '../../css/m/m_r0_ib6g.css';
import '../../css/n/nois3u-zo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_akl_bco"/><circle class="m_r0_ib6g"/><path class="nois3u-zo"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smile-off"} {...others} />);
}

export default Component;
