import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nu6zneb7a.css';
import '../../css/n/nu8d7f9jk.css';
import '../../css/q/qot1bivpe.css';
import '../../css/f/f1z_dbc7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nu6zneb7a"/><path class="nu8d7f9jk"/><path class="qot1bivpe"/><path class="f1z_dbc7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-masonry"} {...others} />);
}

export default Component;
