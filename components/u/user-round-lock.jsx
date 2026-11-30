import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ex9q-286u.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/l/l7vseh3yo.css';
import '../../css/l/l4r64x7ra.css';
import '../../css/h/hh1d_25hq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ex9q-286u"/><path class="o-lrzi39s"/><path class="l7vseh3yo"/><path class="l4r64x7ra"/><path class="hh1d_25hq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-round-lock"} {...others} />);
}

export default Component;
