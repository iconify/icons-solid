import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w73wakbmf.css';
import '../../css/n/nob9vrb_h.css';
import '../../css/e/e87kawfww.css';
import '../../css/p/pdf7lfocw.css';
import '../../css/a/af3t15b_z.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w73wakbmf"/><path class="nob9vrb_h"/><path class="e87kawfww"/><path class="pdf7lfocw"/><path class="af3t15b_z"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-ai"} {...others} />);
}

export default Component;
