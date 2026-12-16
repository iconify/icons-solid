import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/juzvdjb2e.css';
import '../../css/p/p5ovy4bvk.css';
import '../../css/x/xj073ab0f.css';
import '../../css/p/p655wccpj.css';
import '../../css/l/lp71xabfh.css';
import '../../css/b/bzgx2lbab.css';
import '../../css/c/clqenhbaq.css';
import '../../css/j/jrwg51bdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="juzvdjb2e"/><path class="p5ovy4bvk"/><path class="wm-shine xj073ab0f"/><path class="p655wccpj wm-k"/><path class="lp71xabfh wm-a"/><path class="bzgx2lbab"/><path class="clqenhbaq"/><path class="jrwg51bdl wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:files"} {...others} />);
}

export default Component;
