import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vhcyn02em.css';
import '../../css/l/l8_qf1bod.css';
import '../../css/f/fbsiz1bro.css';
import '../../css/p/pjn9pvr6i.css';
import '../../css/p/psrhhwbdj.css';
import '../../css/r/rw3e9gbwf.css';
import '../../css/z/zz2i13bvn.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="vhcyn02em"/><path class="l8_qf1bod"/><path class="fbsiz1bro"/><path class="pjn9pvr6i"/><path class="psrhhwbdj"/><path class="rw3e9gbwf"/><path class="zz2i13bvn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sk-4x3"} {...others} />);
}

export default Component;
