import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/y/y5x9z1bjh.css';
import '../../css/e/efqsgcbdy.css';
import '../../css/r/rgoa9lbkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="y5x9z1bjh"/><path class="efqsgcbdy"/><path class="rgoa9lbkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:contact-book"} {...others} />);
}

export default Component;
