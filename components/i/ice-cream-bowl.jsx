import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hc1nptbvc.css';
import '../../css/y/y1ml1-b8r.css';
import '../../css/k/kggxf5w-e.css';
import '../../css/g/gxnf5zo3x.css';
import '../../css/i/i1g7dpfdv.css';
import '../../css/t/t43w9v28n.css';
import '../../css/w/wrerxobgz.css';
import '../../css/i/icixdnfnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hc1nptbvc wm-k"/><path class="wm-k y1ml1-b8r"/><path class="kggxf5w-e wm-k"/><path class="gxnf5zo3x wm-shine"/><path class="i1g7dpfdv wm-a"/><path class="t43w9v28n wm-a"/><path class="wm-a wrerxobgz"/><path class="icixdnfnv wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:ice-cream-bowl"} {...others} />);
}

export default Component;
