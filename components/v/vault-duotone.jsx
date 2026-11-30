import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/x/xc65j5c7r.css';
import '../../css/m/m8pk0uhlb.css';
import '../../css/z/z_nb7i0ae.css';
import '../../css/c/ct519xbry.css';
import '../../css/w/wfnfnulfx.css';
import '../../css/z/zssncebyz.css';
import '../../css/n/nv7yt-htt.css';
import '../../css/d/dy_3vpb4d.css';
import '../../css/w/wzbtc512b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="xc65j5c7r"/><path class="m8pk0uhlb"/><path class="z_nb7i0ae"/><path class="ct519xbry"/><path class="wfnfnulfx"/><path class="zssncebyz"/><path class="nv7yt-htt"/><path class="dy_3vpb4d"/><path class="wzbtc512b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vault-duotone"} {...others} />);
}

export default Component;
