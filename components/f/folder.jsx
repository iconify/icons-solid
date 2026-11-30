import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fb5ijdb9r.css';
import '../../css/q/qnmuotblz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fb5ijdb9r"/><path class="qnmuotblz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder"} {...others} />);
}

export default Component;
