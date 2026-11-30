import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/b/bywsbzb1w.css';
import '../../css/y/ysq1heb7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jy2u6qbys"/><path class="bywsbzb1w"/><path class="ysq1heb7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:separator-vertical"} {...others} />);
}

export default Component;
