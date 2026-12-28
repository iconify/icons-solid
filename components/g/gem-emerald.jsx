import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xahfzpgzf.css';
import '../../css/m/m3fa9qbbh.css';
import '../../css/q/q_jmzdb8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xahfzpgzf"/><path class="m3fa9qbbh"/><path class="q_jmzdb8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gem-emerald"} {...others} />);
}

export default Component;
