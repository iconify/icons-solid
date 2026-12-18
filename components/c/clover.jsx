import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/ps2k4wu2u.css';
import '../../css/g/gbtahcb0s.css';
import '../../css/a/adef7yb5a.css';
import '../../css/f/fwkh9jood.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ps2k4wu2u"/><path class="gbtahcb0s"/><path class="adef7yb5a"/><path class="fwkh9jood"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clover"} {...others} />);
}

export default Component;
