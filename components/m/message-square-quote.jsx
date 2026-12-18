import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/h/h8daeab-c.css';
import '../../css/v/vi-if-pjr.css';
import '../../css/p/p367flesz.css';
import '../../css/l/lj10pgm_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="h8daeab-c"/><path class="vi-if-pjr"/><path class="p367flesz"/><path class="lj10pgm_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-quote"} {...others} />);
}

export default Component;
