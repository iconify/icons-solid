import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/btp_izb5b.css';
import '../../css/s/s0x690b2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="btp_izb5b"/><path class="s0x690b2c"/><line x1="10.4" x2="13.6" y1="15.75" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blood-type"} {...others} />);
}

export default Component;
