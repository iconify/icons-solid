import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a1ye5hbuw.css';
import '../../css/p/p4os4k_cd.css';
import '../../css/y/yy-abtc8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a1ye5hbuw"/><path class="p4os4k_cd"/><path class="yy-abtc8r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:plug-zap"} {...others} />);
}

export default Component;
