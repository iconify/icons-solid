import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/t/tupdm_sez.css';
import '../../css/f/f23fdcchj.css';
import '../../css/q/qbl2kyy6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="12" x2="12" y1="3" y2="21"/><circle class="tupdm_sez"/><circle class="f23fdcchj"/><line x1="15" x2="18" y1="7.75" y2="7.75"/><line x1="15" x2="18" y1="12" y2="12"/><circle class="qbl2kyy6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mainframe"} {...others} />);
}

export default Component;
