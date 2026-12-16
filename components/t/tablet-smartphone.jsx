import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kx30qlumq.css';
import '../../css/c/ctmh_nb-i.css';
import '../../css/g/gq-jccbpr.css';
import '../../css/f/fkhm09_hs.css';
import '../../css/k/kent-wnew.css';
import '../../css/x/xg6zhxb7x.css';
import '../../css/a/aa-hpscco.css';
import '../../css/t/trilo-15w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kx30qlumq"/><path class="ctmh_nb-i"/><path class="gq-jccbpr wm-shine"/><path class="fkhm09_hs wm-k"/><path class="kent-wnew wm-a"/><path class="xg6zhxb7x"/><path class="aa-hpscco"/><path class="trilo-15w wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tablet-smartphone"} {...others} />);
}

export default Component;
