import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ien92cbic.css';
import '../../css/w/wg1vufd8q.css';
import '../../css/a/ajnpwibza.css';
import '../../css/t/tz-cc2bop.css';
import '../../css/z/zfi9sdvxi.css';
import '../../css/w/wkyf8p6sv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ien92cbic"/><path class="wg1vufd8q"/><path class="ajnpwibza"/><path class="tz-cc2bop"/><path class="zfi9sdvxi"/><path class="wkyf8p6sv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lamp-ceiling"} {...others} />);
}

export default Component;
