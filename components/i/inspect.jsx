import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xkn9cb_sp.css';
import '../../css/f/fr8x_hgrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xkn9cb_sp"/><path class="fr8x_hgrx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:inspect"} {...others} />);
}

export default Component;
