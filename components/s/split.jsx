import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wwsn1qbhy.css';
import '../../css/j/jfjjx5pch.css';
import '../../css/h/hfyg8n-ml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wwsn1qbhy"/><path class="jfjjx5pch"/><path class="hfyg8n-ml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:split"} {...others} />);
}

export default Component;
