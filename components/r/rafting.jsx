import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s00636b2j.css';
import '../../css/j/jgq1p2b-z.css';
import '../../css/m/m_6991b2j.css';
import '../../css/u/u5doo6orm.css';
import '../../css/y/yf-m1bboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s00636b2j"/><path class="jgq1p2b-z"/><circle class="m_6991b2j"/><circle class="u5doo6orm"/><path class="yf-m1bboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rafting"} {...others} />);
}

export default Component;
