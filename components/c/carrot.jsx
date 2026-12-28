import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s476kq1gn.css';
import '../../css/b/bjv8t9vnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s476kq1gn"/><path class="bjv8t9vnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:carrot"} {...others} />);
}

export default Component;
