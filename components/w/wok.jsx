import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6v8olbur.css';
import '../../css/t/tclrd8mrq.css';
import '../../css/q/q_zt22b1u.css';
import '../../css/l/lrn1tqboh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i6v8olbur"/><line x1="16.5" x2="20.75" y1="12" y2="9.25"/><circle class="tclrd8mrq"/><circle class="q_zt22b1u"/><circle class="lrn1tqboh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wok"} {...others} />);
}

export default Component;
