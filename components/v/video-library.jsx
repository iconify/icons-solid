import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wtvxg1bcv.css';
import '../../css/q/qgh5llrss.css';
import '../../css/j/jhhiegbnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wtvxg1bcv"/><path class="qgh5llrss"/><path class="jhhiegbnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video-library"} {...others} />);
}

export default Component;
