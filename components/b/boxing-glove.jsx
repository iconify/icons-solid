import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ujrmkhzmb.css';
import '../../css/e/epyfcpv9u.css';
import '../../css/p/ptdm8vbxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ujrmkhzmb"/><path class="epyfcpv9u"/><path class="ptdm8vbxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:boxing-glove"} {...others} />);
}

export default Component;
