import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aw0qaobtf.css';
import '../../css/y/y1xe-x5pr.css';
import '../../css/u/u5uca62hr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aw0qaobtf"/><path class="y1xe-x5pr"/><path class="u5uca62hr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:merge"} {...others} />);
}

export default Component;
