import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cz41eo7vw.css';
import '../../css/o/oaa9_hb3y.css';
import '../../css/l/lvv_18b0n.css';
import '../../css/u/u-993-bnw.css';
import '../../css/y/yu3hrl6ht.css';
import '../../css/g/g6pag6bvh.css';
import '../../css/k/kmarfzbec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cz41eo7vw"/><path class="oaa9_hb3y"/><path class="lvv_18b0n wm-shine"/><path class="u-993-bnw wm-k"/><path class="wm-a yu3hrl6ht"/><path class="g6pag6bvh"/><path class="kmarfzbec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:api"} {...others} />);
}

export default Component;
