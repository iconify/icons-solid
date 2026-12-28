import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u1e5y0ugn.css';
import '../../css/b/b8nvk7b2m.css';
import '../../css/m/mqh6tfi2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u1e5y0ugn"/><path class="b8nvk7b2m"/><path class="mqh6tfi2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lungs"} {...others} />);
}

export default Component;
