import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf11qv_ix.css';
import '../../css/a/aikp6cscc.css';
import '../../css/s/s7pk5dbjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sf11qv_ix"/><rect class="aikp6cscc"/><path class="s7pk5dbjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sauce-bottle"} {...others} />);
}

export default Component;
