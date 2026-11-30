import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ekc0gwsij.css';
import '../../css/q/qnmuotblz.css';
import '../../css/q/qfa68ypzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ekc0gwsij"/><path class="qnmuotblz"/><path class="qfa68ypzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-check"} {...others} />);
}

export default Component;
