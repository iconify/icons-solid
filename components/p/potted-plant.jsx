import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/ujvxy2bgd.css';
import '../../css/n/ntdz_cbid.css';
import '../../css/n/norhd2bci.css';
import '../../css/s/si1s4kb7y.css';
import '../../css/z/z9esmacjd.css';
import '../../css/z/z6lxyjbfg.css';
import '../../css/o/o7v5vbcxo.css';
import '../../css/c/c-tl4j0zc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ujvxy2bgd"/><path class="ntdz_cbid"/><path class="norhd2bci wm-shine"/><path class="si1s4kb7y wm-k"/><path class="wm-a z9esmacjd"/><path class="z6lxyjbfg"/><path class="o7v5vbcxo"/><path class="c-tl4j0zc wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:potted-plant"} {...others} />);
}

export default Component;
