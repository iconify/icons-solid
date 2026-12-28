import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rizhbdw2i.css';
import '../../css/i/i92z91bld.css';
import '../../css/m/mm5y3-lax.css';
import '../../css/r/r3zdu25pr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rizhbdw2i"/><path class="i92z91bld"/><path class="mm5y3-lax"/><path class="r3zdu25pr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rubber-stamp"} {...others} />);
}

export default Component;
