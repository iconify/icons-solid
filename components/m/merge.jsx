import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ofnbuabty.css';
import '../../css/t/tv66859li.css';
import '../../css/w/waua34bis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ofnbuabty"/><path class="tv66859li"/><path class="waua34bis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:merge"} {...others} />);
}

export default Component;
