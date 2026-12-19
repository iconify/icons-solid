import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/b/bqdp-xbib.css';
import '../../css/x/xw63nnbpl.css';
import '../../css/v/vsg4-wbqu.css';
import '../../css/f/fhnlkfb8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="bqdp-xbib"/><path class="xw63nnbpl"/><path class="vsg4-wbqu"/><path class="fhnlkfb8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chrome-outline"} {...others} />);
}

export default Component;
