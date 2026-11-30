import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ye_5qxb-q.css';
import '../../css/q/qnmuotblz.css';
import '../../css/h/hnf_vhgzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ye_5qxb-q"/><path class="qnmuotblz"/><path class="hnf_vhgzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-minus"} {...others} />);
}

export default Component;
