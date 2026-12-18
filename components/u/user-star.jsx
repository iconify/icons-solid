import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/d/dh2so1j8h.css';
import '../../css/o/obuwvpbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="dh2so1j8h"/><path class="obuwvpbxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-star"} {...others} />);
}

export default Component;
