import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u9yer5b5v.css';
import '../../css/m/m-5v4csny.css';
import '../../css/l/lhus_vb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u9yer5b5v"/><rect class="m-5v4csny"/><path class="lhus_vb3v"/><line x1="16" x2="19" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-glasses"} {...others} />);
}

export default Component;
