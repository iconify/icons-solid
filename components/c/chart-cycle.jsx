import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwe-9d8rn.css';
import '../../css/r/rhrzzab6d.css';
import '../../css/i/izwkmwk6s.css';
import '../../css/s/sf-tabcou.css';
import '../../css/d/d4fpfhb9c.css';
import '../../css/u/uu8a-rbou.css';
import '../../css/w/w14mf1bul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mwe-9d8rn"/><circle class="rhrzzab6d"/><circle class="izwkmwk6s"/><path class="sf-tabcou"/><path class="d4fpfhb9c"/><path class="uu8a-rbou"/><path class="w14mf1bul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-cycle"} {...others} />);
}

export default Component;
