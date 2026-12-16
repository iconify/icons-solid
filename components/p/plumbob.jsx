import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/n/n7b9tkb4l.css';
import '../../css/n/ni7wm6byl.css';
import '../../css/d/dbeicybvl.css';
import '../../css/b/b-q3iobqy.css';
import '../../css/c/cik-ckb6s.css';
import '../../css/u/unlbg4bgq.css';
import '../../css/u/uqbuwvbgk.css';
import '../../css/i/iduu6rbgj.css';
import '../../css/y/yqn779bky.css';
import '../../css/v/v1z-5_bwj.css';
import '../../css/a/al5fbvbhn.css';
import '../../css/y/ycz_s8bdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="n7b9tkb4l wm-shadow"/><path class="ni7wm6byl wm-shadow"/><path class="dbeicybvl wm-deco"/><path class="b-q3iobqy wm-shadow"/><path class="cik-ckb6s wm-k"/><path class="unlbg4bgq wm-k"/><path class="uqbuwvbgk wm-k"/><path class="iduu6rbgj wm-k"/><path class="wm-k yqn779bky"/><path class="v1z-5_bwj wm-k"/><path class="al5fbvbhn wm-k"/><path class="wm-deco ycz_s8bdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:plumbob"} {...others} />);
}

export default Component;
