import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nq6f056mc.css';
import '../../css/e/e94yrzbhe.css';
import '../../css/g/gl3o38_gx.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gwpr_dn2l.css';
import '../../css/m/m_60sd84g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nq6f056mc"/><path class="e94yrzbhe"/><path class="gl3o38_gx"/><path class="ffs26fbkv"/><path class="gwpr_dn2l"/><path class="m_60sd84g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:screen-share-duotone"} {...others} />);
}

export default Component;
