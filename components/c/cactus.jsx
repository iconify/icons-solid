import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i3c4-3hbx.css';
import '../../css/r/rscnu7b9l.css';
import '../../css/b/b-pa-7bjz.css';
import '../../css/k/kztw_db4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i3c4-3hbx"/><path class="rscnu7b9l"/><path class="b-pa-7bjz"/><path class="kztw_db4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cactus"} {...others} />);
}

export default Component;
