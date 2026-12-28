import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j3m5l6qxm.css';
import '../../css/u/usev_bbhx.css';
import '../../css/f/fb5my_2gz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j3m5l6qxm"/><path class="usev_bbhx"/><path class="fb5my_2gz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:folder-open-dot"} {...others} />);
}

export default Component;
