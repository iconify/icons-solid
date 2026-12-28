import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9_6vibza.css';
import '../../css/x/x6uo8bbvu.css';
import '../../css/i/i7iid5wrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m9_6vibza"/><path class="x6uo8bbvu"/><path class="i7iid5wrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace"} {...others} />);
}

export default Component;
