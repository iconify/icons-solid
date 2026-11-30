import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lgqlpybmf.css';
import '../../css/f/fjv716blk.css';
import '../../css/g/gkjl5wkpu.css';
import '../../css/l/l72qr0x5w.css';
import '../../css/o/oazew5bxx.css';
import '../../css/k/kh4ujebfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lgqlpybmf"/><path class="fjv716blk"/><path class="gkjl5wkpu"/><path class="l72qr0x5w"/><path class="oazew5bxx"/><path class="kh4ujebfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-down-from-line-duotone"} {...others} />);
}

export default Component;
