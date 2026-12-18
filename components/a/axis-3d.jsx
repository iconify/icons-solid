import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u32elrbmt.css';
import '../../css/d/dj440-bbs.css';
import '../../css/n/njh4w_b6y.css';
import '../../css/k/kleyrgmsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u32elrbmt"/><path class="dj440-bbs"/><path class="njh4w_b6y"/><path class="kleyrgmsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:axis-3d"} {...others} />);
}

export default Component;
