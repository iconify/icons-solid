import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fz2yndu4w.css';
import '../../css/y/ykns58esp.css';
import '../../css/r/rgfbzrbzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fz2yndu4w"/><path class="ykns58esp"/><path class="rgfbzrbzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-text"} {...others} />);
}

export default Component;
