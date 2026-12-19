import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y90dznhox.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/i/ionte-m7w.css';
import '../../css/i/idm5zfhrp.css';
import '../../css/d/d5woasbxd.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y90dznhox"/><path class="q6pb-z32j"/><path class="ionte-m7w"/><path class="idm5zfhrp"/><path class="d5woasbxd"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add"} {...others} />);
}

export default Component;
