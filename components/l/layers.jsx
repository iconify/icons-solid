import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hxvy9bccs.css';
import '../../css/r/r_imxtptd.css';
import '../../css/v/vx95cdixa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hxvy9bccs"/><path class="r_imxtptd"/><path class="vx95cdixa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layers"} {...others} />);
}

export default Component;
