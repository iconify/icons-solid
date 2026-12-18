import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/v/vlfpssodi.css';
import '../../css/n/nr5-ms46u.css';
import '../../css/n/n8qr88bat.css';
import '../../css/i/ieivh34lm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rtum2dbvw"/><circle class="vlfpssodi"/><path class="nr5-ms46u"/><circle class="n8qr88bat"/><circle class="ieivh34lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:persona"} {...others} />);
}

export default Component;
