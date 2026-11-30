import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i-i38hogp.css';
import '../../css/e/eesmhrb3w.css';
import '../../css/r/rlo4zdngn.css';
import '../../css/x/xslsg6y7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i-i38hogp"/><path class="eesmhrb3w"/><path class="rlo4zdngn"/><path class="xslsg6y7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-search"} {...others} />);
}

export default Component;
