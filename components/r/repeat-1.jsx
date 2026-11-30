import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/npozdfbke.css';
import '../../css/t/tapx_tx9p.css';
import '../../css/y/y6zwgitia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="npozdfbke"/><path class="tapx_tx9p"/><path class="y6zwgitia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:repeat-1"} {...others} />);
}

export default Component;
