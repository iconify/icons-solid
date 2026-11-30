import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s-yi_o3no.css';
import '../../css/b/bj6lombyu.css';
import '../../css/r/r179vib8b.css';
import '../../css/y/y7uu6kd7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s-yi_o3no"/><path class="bj6lombyu"/><path class="r179vib8b"/><path class="y7uu6kd7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:nfc"} {...others} />);
}

export default Component;
