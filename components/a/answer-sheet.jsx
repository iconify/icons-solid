import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/u/u-jm2bhfx.css';
import '../../css/i/ia1j91t3k.css';
import '../../css/u/u1r3bl39p.css';
import '../../css/m/m_on_qb2j.css';
import '../../css/t/tfwklnb4k.css';
import '../../css/r/r8bkz6t1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="skt8xiv2c"/><circle class="u-jm2bhfx"/><circle class="ia1j91t3k"/><circle class="u1r3bl39p"/><circle class="m_on_qb2j"/><circle class="tfwklnb4k"/><circle class="r8bkz6t1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:answer-sheet"} {...others} />);
}

export default Component;
