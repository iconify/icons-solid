import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqpszjnlt.css';
import '../../css/n/nn2mznbaj.css';
import '../../css/p/p0avybbyu.css';
import '../../css/u/u5ifxp8dc.css';
import '../../css/l/l4hijeb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqpszjnlt"/><rect class="nn2mznbaj"/><circle class="p0avybbyu"/><circle class="u5ifxp8dc"/><circle class="l4hijeb0l"/><line x1="11.25" x2="15.5" y1="10.5" y2="10.5"/><line x1="11.25" x2="15.5" y1="14" y2="14"/><line x1="11.25" x2="14" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clipboard-list"} {...others} />);
}

export default Component;
