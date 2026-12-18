import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/az-uvcbva.css';
import '../../css/y/ygvbsv--n.css';
import '../../css/k/kikpvr41r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="az-uvcbva"/><rect class="ygvbsv--n"/><path class="kikpvr41r"/><line x1="13.25" x2="13.75" y1="14.5" y2="14.5"/><line x1="15.75" x2="16.25" y1="14.5" y2="14.5"/><line x1="18.25" x2="18.75" y1="14.5" y2="14.5"/><line x1="13.25" x2="13.75" y1="12" y2="12"/><line x1="15.75" x2="16.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:film-roll"} {...others} />);
}

export default Component;
