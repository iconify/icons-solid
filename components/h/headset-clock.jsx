import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3cij7m2u.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/h/hrpl_eblx.css';
import '../../css/a/a0318i1-u.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r3cij7m2u"/><rect class="acgd7tj4s"/><path class="hrpl_eblx"/><path class="a0318i1-u"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headset-clock"} {...others} />);
}

export default Component;
