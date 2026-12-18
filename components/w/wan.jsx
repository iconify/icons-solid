import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kj_g7_bka.css';
import '../../css/n/neiy6hbeb.css';
import '../../css/z/zlc73tbzk.css';
import '../../css/o/ok219mbzl.css';
import '../../css/j/jzcm0vbrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kj_g7_bka"/><line x1="7.25" x2="16.75" y1="7.5" y2="7.5"/><path class="neiy6hbeb"/><line x1="12" x2="12" y1="12.25" y2="14.25"/><path class="zlc73tbzk"/><rect class="ok219mbzl"/><rect class="jzcm0vbrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wan"} {...others} />);
}

export default Component;
