import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tt6e5b76v.css';
import '../../css/p/p22pm2-2k.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/u/u6do4hbmu.css';
import '../../css/c/ckvz4bbln.css';
import '../../css/p/pbyj6r3uc.css';
import '../../css/a/a-uzyzblx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tt6e5b76v"/><path class="p22pm2-2k"/><path class="boz1ay-3b"/><path class="u6do4hbmu"/><path class="ckvz4bbln"/><path class="pbyj6r3uc"/><path class="a-uzyzblx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-scan-duotone"} {...others} />);
}

export default Component;
