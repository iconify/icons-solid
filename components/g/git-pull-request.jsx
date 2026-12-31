import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/flen3tbdj.css';
import '../../css/l/lyxymkb3d.css';
import '../../css/s/s_wp055nf.css';
import '../../css/x/xenr55hzn.css';
import '../../css/u/up-zrv5cu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="flen3tbdj"><circle class="lyxymkb3d"/><circle class="s_wp055nf"/><circle class="xenr55hzn"/><path class="up-zrv5cu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"codex:git-pull-request"} {...others} />);
}

export default Component;
