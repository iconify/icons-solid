import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l2pzadf3f.css';
import '../../css/h/hfij1bbvu.css';
import '../../css/j/j43ucfbne.css';
import '../../css/n/nvq_yqb4u.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l2pzadf3f"/><path class="hfij1bbvu"/><path class="j43ucfbne"/><path class="nvq_yqb4u"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-dashboard-ai"} {...others} />);
}

export default Component;
