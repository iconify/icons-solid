import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/e/ezxkpc9kw.css';
import '../../css/j/j2kirwoin.css';
import '../../css/n/n_tos2bij.css';
import '../../css/a/aemwhzbwr.css';
import '../../css/n/nnay3jypp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="ezxkpc9kw"/><path class="j2kirwoin"/><path class="n_tos2bij"/><path class="aemwhzbwr"/><path class="nnay3jypp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-remove"} {...others} />);
}

export default Component;
