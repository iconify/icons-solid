import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yyqin_rpb.css';
import '../../css/r/rmo8blb2k.css';
import '../../css/e/ecd85y6qw.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/a/aeuqnub8s.css';
import '../../css/t/tpcq6-b2m.css';
import '../../css/i/ipruotblm.css';
import '../../css/p/p6355bjnr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a-mm_w60t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yyqin_rpb"/><path class="rmo8blb2k"/><path class="ecd85y6qw"/><path class="s8-s61bjk"/><path class="aeuqnub8s"/><path class="tpcq6-b2m"/><path class="ipruotblm"/><path class="p6355bjnr"/><path class="sxs-rfblv"/><path class="a-mm_w60t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flashlight-off-duotone"} {...others} />);
}

export default Component;
