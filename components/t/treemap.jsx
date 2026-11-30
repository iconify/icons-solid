import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/u/u13jz7mit.css';
import '../../css/s/sn3i834of.css';
import '../../css/t/tk6c4pg0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="u13jz7mit"/><path class="sn3i834of"/><path class="tk6c4pg0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:treemap"} {...others} />);
}

export default Component;
